package pl.biuroszyfrow.account;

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

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestcontainersConfiguration.class)
class AccountTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AppUserRepository users;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @BeforeEach
    void cleanUsers() {
        users.deleteAll();
    }

    @Test
    void registerCreatesAPlayerAndReturnsAToken() throws Exception {
        register("rejewski", "enigma1932")
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.user.username").value("rejewski"))
                .andExpect(jsonPath("$.user.role").value("PLAYER"))
                .andExpect(jsonPath("$.user.passwordHash").doesNotExist());
    }

    @Test
    void passwordIsStoredHashed() throws Exception {
        register("zygalski", "feuilles1938");
        AppUser user = users.findByUsernameIgnoreCase("zygalski").orElseThrow();
        assertThat(user.getPasswordHash()).isNotEqualTo("feuilles1938");
        assertThat(passwordEncoder.matches("feuilles1938", user.getPasswordHash())).isTrue();
    }

    @Test
    void usernameMustBeUniqueIgnoringCase() throws Exception {
        register("rozycki", "horloge1934").andExpect(status().isCreated());
        register("Rozycki", "autremotdepasse")
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.detail").value("Le nom d'utilisateur « Rozycki » est déjà pris."));
    }

    @Test
    void invalidRegistrationListsTheErrors() throws Exception {
        register("a", "court")
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.username").exists())
                .andExpect(jsonPath("$.errors.password").value("Le mot de passe fait entre 8 et 72 caractères."));
    }

    @Test
    void loginWithTheRightPasswordReturnsAToken() throws Exception {
        register("langer", "pyry1939!");
        login("LANGER", "pyry1939!")
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.user.username").value("langer"));
    }

    @Test
    void loginWithAWrongPasswordIsRefused() throws Exception {
        register("ciezki", "bureau1932");
        login("ciezki", "mauvais-mot")
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.detail").value("Nom d'utilisateur ou mot de passe incorrect."));
        login("inconnu", "bureau1932")
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.detail").value("Nom d'utilisateur ou mot de passe incorrect."));
    }

    @Test
    void profileNeedsAToken() throws Exception {
        mockMvc.perform(get("/api/me")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/me").header("Authorization", "Bearer faux.jeton.signature"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void profileReturnsTheConnectedUser() throws Exception {
        String token = tokenOf(register("palluth", "ava-radio1"));
        mockMvc.perform(get("/api/me").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("palluth"))
                .andExpect(jsonPath("$.role").value("PLAYER"));
    }

    @Test
    void playersCannotReachAdminRoutes() throws Exception {
        String token = tokenOf(register("joueuse", "motdepasse1"));
        mockMvc.perform(get("/api/admin/users").header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminsCanListUsers() throws Exception {
        users.save(new AppUser("admin", passwordEncoder.encode("admin-secret"), Role.ADMIN));
        register("joueuse", "motdepasse1");
        String token = tokenOf(login("admin", "admin-secret"));
        mockMvc.perform(get("/api/admin/users").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].username", hasItem("joueuse")));
    }

    private ResultActions register(String username, String password) throws Exception {
        return mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(credentials(username, password)));
    }

    private ResultActions login(String username, String password) throws Exception {
        return mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(credentials(username, password)));
    }

    private static String credentials(String username, String password) {
        return "{\"username\":\"" + username + "\",\"password\":\"" + password + "\"}";
    }

    private static String tokenOf(ResultActions result) throws Exception {
        return JsonPath.read(result.andReturn().getResponse().getContentAsString(), "$.token");
    }
}
