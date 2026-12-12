package pl.biuroszyfrow.account;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class AdminAccountInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminAccountInitializer.class);

    private final AppUserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final String username;
    private final String password;

    public AdminAccountInitializer(AppUserRepository users, PasswordEncoder passwordEncoder,
                                   @Value("${app.admin.username:}") String username,
                                   @Value("${app.admin.password:}") String password) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.username = username;
        this.password = password;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (username.isBlank() || password.isBlank()) {
            return;
        }
        AppUser admin = users.findByUsernameIgnoreCase(username)
                .orElseGet(() -> new AppUser(username, passwordEncoder.encode(password), Role.ADMIN));
        if (admin.getRole() != Role.ADMIN) {
            admin.setRole(Role.ADMIN);
        }
        users.save(admin);
        log.info("Compte administrateur prêt : {}", username);
    }
}
