package pl.biuroszyfrow.progress;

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
import org.springframework.test.web.servlet.ResultActions;
import pl.biuroszyfrow.TestcontainersConfiguration;
import pl.biuroszyfrow.account.AppUser;
import pl.biuroszyfrow.account.AppUserRepository;
import pl.biuroszyfrow.account.Role;
import pl.biuroszyfrow.game.PuzzleRepository;

import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class ProgressTests {

    private static final String MACHINE_PUZZLE = """
            {"chapterNumber": 1, "position": %d, "type": "DECIPHER", "title": "Énigme %d",
             "instructions": "Déchiffre le message.", "difficulty": 1, "reflector": "B",
             "rotors": "I II III", "rings": "AAA", "start": "AAA", "plaintext": "AAAAA",
             "hints": ["Premier indice.", "Deuxième indice."]}
            """;

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PuzzleRepository puzzles;

    @Autowired
    private ProgressRepository progress;

    @Autowired
    private AppUserRepository users;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private String adminToken;
    private String playerToken;
    private long first;
    private long second;

    @BeforeEach
    void setUp() throws Exception {
        progress.deleteAll();
        puzzles.deleteAll();
        users.deleteAll();
        users.save(new AppUser("admin", passwordEncoder.encode("admin-secret"), Role.ADMIN));
        users.save(new AppUser("joueuse", passwordEncoder.encode("joueuse-secret"), Role.PLAYER));
        adminToken = login("admin", "admin-secret");
        playerToken = login("joueuse", "joueuse-secret");
        first = createPuzzle(MACHINE_PUZZLE.formatted(1, 1));
        second = createPuzzle(MACHINE_PUZZLE.formatted(2, 2));
    }

    @Test
    void progressNeedsAnAccount() throws Exception {
        mockMvc.perform(get("/api/me/progress")).andExpect(status().isUnauthorized());
    }

    @Test
    void anonymousPlayersCanAnswerWithoutSavingAnything() throws Exception {
        answer(first, "AAAAA", null)
                .andExpect(jsonPath("$.correct").value(true))
                .andExpect(jsonPath("$.score").value(nullValue()));
        org.assertj.core.api.Assertions.assertThat(progress.count()).isZero();
    }

    @Test
    void solvingWithoutHelpGivesTheFullScore() throws Exception {
        answer(first, "AAAAA", playerToken)
                .andExpect(jsonPath("$.correct").value(true))
                .andExpect(jsonPath("$.score").value(100));
    }

    @Test
    void hintsAndWrongAnswersLowerTheScore() throws Exception {
        hint(first, 2);
        answer(first, "BBBBB", playerToken).andExpect(jsonPath("$.correct").value(false));
        answer(first, "AAAAA", playerToken).andExpect(jsonPath("$.score").value(55));
    }

    @Test
    void askingTheSameHintTwiceCountsOnce() throws Exception {
        hint(first, 1);
        hint(first, 1);
        answer(first, "AAAAA", playerToken).andExpect(jsonPath("$.score").value(80));
    }

    @Test
    void scoreDoesNotChangeOnceSolved() throws Exception {
        answer(first, "AAAAA", playerToken);
        hint(first, 2);
        answer(first, "BBBBB", playerToken);
        answer(first, "AAAAA", playerToken).andExpect(jsonPath("$.score").value(100));
    }

    @Test
    void overviewShowsWhereToResume() throws Exception {
        answer(first, "AAAAA", playerToken);
        mockMvc.perform(get("/api/me/progress").header("Authorization", "Bearer " + playerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalScore").value(100))
                .andExpect(jsonPath("$.solvedCount").value(1))
                .andExpect(jsonPath("$.puzzleCount").value(2))
                .andExpect(jsonPath("$.chapters[0].solvedCount").value(1))
                .andExpect(jsonPath("$.chapters[0].resumePuzzleId").value(second))
                .andExpect(jsonPath("$.chapters[0].puzzles[0].status").value("SOLVED"))
                .andExpect(jsonPath("$.chapters[0].puzzles[1].status").value(nullValue()));
    }

    @Test
    void progressIsPersonal() throws Exception {
        answer(first, "AAAAA", playerToken);
        mockMvc.perform(get("/api/me/progress").header("Authorization", "Bearer " + adminToken))
                .andExpect(jsonPath("$.solvedCount").value(0));
    }

    @Test
    void playerCanResetTheirProgress() throws Exception {
        answer(first, "AAAAA", playerToken);
        mockMvc.perform(delete("/api/me/progress").header("Authorization", "Bearer " + playerToken))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/api/me/progress").header("Authorization", "Bearer " + playerToken))
                .andExpect(jsonPath("$.solvedCount").value(0));
    }

    private void hint(long puzzleId, int index) throws Exception {
        mockMvc.perform(get("/api/puzzles/" + puzzleId + "/hints/" + index)
                        .header("Authorization", "Bearer " + playerToken))
                .andExpect(status().isOk());
    }

    private ResultActions answer(long puzzleId, String value, String token) throws Exception {
        var request = post("/api/puzzles/" + puzzleId + "/answer")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"answer\":\"" + value + "\"}");
        if (token != null) {
            request.header("Authorization", "Bearer " + token);
        }
        return mockMvc.perform(request).andExpect(status().isOk());
    }

    private long createPuzzle(String json) throws Exception {
        String body = mockMvc.perform(post("/api/admin/puzzles").header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        return ((Number) JsonPath.read(body, "$.id")).longValue();
    }

    private String login(String username, String password) throws Exception {
        String body = mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"" + username + "\",\"password\":\"" + password + "\"}"))
                .andReturn().getResponse().getContentAsString();
        return JsonPath.read(body, "$.token");
    }
}
