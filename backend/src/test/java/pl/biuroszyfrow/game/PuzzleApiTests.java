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
import pl.biuroszyfrow.TestcontainersConfiguration;
import pl.biuroszyfrow.account.AppUser;
import pl.biuroszyfrow.account.AppUserRepository;
import pl.biuroszyfrow.account.Role;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class PuzzleApiTests {

    static final String PUZZLE = """
            {
              "chapterNumber": 1,
              "position": 1,
              "type": "DECIPHER",
              "title": "Premier message",
              "instructions": "Règle la machine et déchiffre le message.",
              "difficulty": 1,
              "reflector": "B",
              "rotors": "I II III",
              "rings": "AAA",
              "start": "AAA",
              "plugboard": "",
              "plaintext": "AAAAA",
              "hints": ["Tous les rotors sont sur A.", "Le réflecteur est B."]
            }
            """;

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PuzzleRepository puzzles;

    @Autowired
    private AppUserRepository users;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private String adminToken;
    private String playerToken;

    @BeforeEach
    void setUp() throws Exception {
        puzzles.deleteAll();
        users.deleteAll();
        users.save(new AppUser("admin", passwordEncoder.encode("admin-secret"), Role.ADMIN));
        users.save(new AppUser("joueuse", passwordEncoder.encode("joueuse-secret"), Role.PLAYER));
        adminToken = login("admin", "admin-secret");
        playerToken = login("joueuse", "joueuse-secret");
    }

    @Test
    void listsTheFiveChaptersWithoutAccount() throws Exception {
        mockMvc.perform(get("/api/chapters"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)))
                .andExpect(jsonPath("$[0].title").value("La machine"))
                .andExpect(jsonPath("$[4].period").value("Juillet 1939"));
    }

    @Test
    void chapterDetailListsItsPuzzles() throws Exception {
        long id = createPuzzle();
        mockMvc.perform(get("/api/chapters/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.historyMd").isNotEmpty())
                .andExpect(jsonPath("$.puzzles[0].id").value(id))
                .andExpect(jsonPath("$.puzzles[0].title").value("Premier message"));
    }

    @Test
    void serverEnciphersThePlaintextWhenCreatingAPuzzle() throws Exception {
        long id = createPuzzle();
        mockMvc.perform(get("/api/puzzles/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.ciphertext").value("BDZGO"))
                .andExpect(jsonPath("$.hintCount").value(2));
    }

    @Test
    void checksAnswersWithoutRevealingTheSolution() throws Exception {
        long id = createPuzzle();
        answer(id, "aaa aa").andExpect(jsonPath("$.correct").value(true));
        answer(id, "AAAAB").andExpect(jsonPath("$.correct").value(false));
    }

    @Test
    void givesHintsOneByOne() throws Exception {
        long id = createPuzzle();
        mockMvc.perform(get("/api/puzzles/" + id + "/hints/2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.text").value("Le réflecteur est B."));
        mockMvc.perform(get("/api/puzzles/" + id + "/hints/3"))
                .andExpect(status().isNotFound());
    }

    @Test
    void unknownPuzzleReturns404() throws Exception {
        mockMvc.perform(get("/api/puzzles/999999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.detail").value("L'énigme 999999 n'existe pas."));
    }

    @Test
    void onlyAdminsCanManagePuzzles() throws Exception {
        mockMvc.perform(post("/api/admin/puzzles").contentType(MediaType.APPLICATION_JSON).content(PUZZLE))
                .andExpect(status().isUnauthorized());
        mockMvc.perform(post("/api/admin/puzzles").header("Authorization", "Bearer " + playerToken)
                        .contentType(MediaType.APPLICATION_JSON).content(PUZZLE))
                .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/admin/puzzles").header("Authorization", "Bearer " + playerToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminCanUpdateAndDeleteAPuzzle() throws Exception {
        long id = createPuzzle();
        mockMvc.perform(put("/api/admin/puzzles/" + id).header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON).content(PUZZLE.replace("Premier message", "Message corrigé")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Message corrigé"));
        mockMvc.perform(delete("/api/admin/puzzles/" + id).header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/api/puzzles/" + id)).andExpect(status().isNotFound());
    }

    @Test
    void rejectsInvalidMachineSettings() throws Exception {
        mockMvc.perform(post("/api/admin/puzzles").header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON).content(PUZZLE.replace("I II III", "I I III")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detail").value("Chaque rotor ne peut être monté qu'une seule fois."));
    }

    @Test
    void puzzlesCanBeMiniGamesWithoutTheMachine() throws Exception {
        String miniGame = """
                {"chapterNumber": 5, "position": 1, "type": "DIALOGUE", "title": "La réunion de Pyry",
                 "instructions": "Retrouve l'année de la réunion.", "difficulty": 1, "solution": "1939",
                 "config": {"characters": ["Rejewski", "Langer"], "layout": "foret"}}
                """;
        String body = mockMvc.perform(post("/api/admin/puzzles").header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON).content(miniGame))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        long id = ((Number) JsonPath.read(body, "$.id")).longValue();
        mockMvc.perform(get("/api/puzzles/" + id))
                .andExpect(jsonPath("$.type").value("DIALOGUE"))
                .andExpect(jsonPath("$.ciphertext").doesNotExist())
                .andExpect(jsonPath("$.config.characters[1]").value("Langer"));
        answer(id, " 1939 ").andExpect(jsonPath("$.correct").value(true));
        answer(id, "1938").andExpect(jsonPath("$.correct").value(false));
    }

    @Test
    void puzzleWithoutMachineNeedsASolution() throws Exception {
        mockMvc.perform(post("/api/admin/puzzles").header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"position\": 1, \"type\": \"DIALOGUE\", \"title\": \"Sans réponse\", "
                                + "\"instructions\": \"Rien.\", \"difficulty\": 1}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detail").value("Une énigme sans machine doit avoir une solution."));
    }

    @Test
    void adminCanEditAChapterText() throws Exception {
        mockMvc.perform(put("/api/admin/chapters/2").header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"La faille\",\"period\":\"1932\",\"historyMd\":\"Nouveau texte.\"}"))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/api/chapters/2")).andExpect(jsonPath("$.historyMd").value("Nouveau texte."));
    }

    private long createPuzzle() throws Exception {
        String body = mockMvc.perform(post("/api/admin/puzzles").header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON).content(PUZZLE))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        return ((Number) JsonPath.read(body, "$.id")).longValue();
    }

    private org.springframework.test.web.servlet.ResultActions answer(long id, String value) throws Exception {
        return mockMvc.perform(post("/api/puzzles/" + id + "/answer")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"answer\":\"" + value + "\"}"));
    }

    private String login(String username, String password) throws Exception {
        String body = mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"" + username + "\",\"password\":\"" + password + "\"}"))
                .andReturn().getResponse().getContentAsString();
        return JsonPath.read(body, "$.token");
    }
}
