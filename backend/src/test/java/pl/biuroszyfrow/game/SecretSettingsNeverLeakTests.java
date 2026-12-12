package pl.biuroszyfrow.game;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import pl.biuroszyfrow.TestcontainersConfiguration;
import pl.biuroszyfrow.account.AppUser;
import pl.biuroszyfrow.account.AppUserRepository;
import pl.biuroszyfrow.account.Role;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class SecretSettingsNeverLeakTests {

    private static final String PLAINTEXT = "WETTERVORHERSAGEBISKAYA";
    private static final String PLUGBOARD = "QZ JX";
    private static final List<String> FORBIDDEN_KEYS =
            List.of("secret", "reflector", "rotors", "rings", "start", "plugboard", "plaintext", "solution");

    private static final JsonMapper JSON = JsonMapper.builder().build();

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PuzzleRepository puzzles;

    @Autowired
    private AppUserRepository users;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private long puzzleId;

    @BeforeEach
    void createSecretPuzzle() throws Exception {
        puzzles.deleteAll();
        users.deleteAll();
        users.save(new AppUser("admin", passwordEncoder.encode("admin-secret"), Role.ADMIN));
        String token = JsonPath.read(mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"admin-secret\"}"))
                .andReturn().getResponse().getContentAsString(), "$.token");
        String puzzle = """
                {"chapterNumber": 1, "position": 1, "type": "DECIPHER", "title": "Bulletin météo",
                 "instructions": "Déchiffre le bulletin.", "difficulty": 3, "reflector": "C",
                 "rotors": "V III I", "rings": "MQR", "start": "XKF", "plugboard": "%s",
                 "plaintext": "%s", "hints": ["Le message parle du temps."]}
                """.formatted(PLUGBOARD, PLAINTEXT);
        String body = mockMvc.perform(post("/api/admin/puzzles").header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON).content(puzzle))
                .andReturn().getResponse().getContentAsString();
        puzzleId = ((Number) JsonPath.read(body, "$.id")).longValue();
    }

    @Test
    void noPublicResponseContainsTheSecretSettingsOrTheSolution() throws Exception {
        List<MockHttpServletRequestBuilder> publicRequests = List.of(
                get("/api/chapters"),
                get("/api/chapters/1"),
                get("/api/puzzles/" + puzzleId),
                get("/api/puzzles/" + puzzleId + "/hints/1"),
                post("/api/puzzles/" + puzzleId + "/answer").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"answer\":\"" + PLAINTEXT + "\"}"),
                post("/api/puzzles/" + puzzleId + "/answer").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"answer\":\"FAUX\"}"));

        for (MockHttpServletRequestBuilder request : publicRequests) {
            String body = mockMvc.perform(request).andReturn().getResponse().getContentAsString();
            assertThat(body).isNotBlank();
            assertThat(body.replace(" ", "")).doesNotContain(PLAINTEXT);
            for (String key : keysOf(JSON.readTree(body))) {
                String lower = key.toLowerCase(Locale.ROOT);
                assertThat(FORBIDDEN_KEYS).noneMatch(lower::contains);
            }
        }
    }

    private static List<String> keysOf(JsonNode node) {
        List<String> keys = new ArrayList<>();
        if (node.isObject()) {
            for (Map.Entry<String, JsonNode> entry : node.properties()) {
                keys.add(entry.getKey());
                keys.addAll(keysOf(entry.getValue()));
            }
        } else if (node.isArray()) {
            for (JsonNode element : node) {
                keys.addAll(keysOf(element));
            }
        }
        return keys;
    }
}
