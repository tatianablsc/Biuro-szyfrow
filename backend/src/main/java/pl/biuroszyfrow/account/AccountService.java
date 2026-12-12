package pl.biuroszyfrow.account;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.biuroszyfrow.account.AccountDtos.AuthResponse;
import pl.biuroszyfrow.account.AccountDtos.LoginRequest;
import pl.biuroszyfrow.account.AccountDtos.RegisterRequest;
import pl.biuroszyfrow.account.AccountDtos.UserResponse;
import pl.biuroszyfrow.security.TokenService;
import pl.biuroszyfrow.security.TokenService.IssuedToken;

import java.util.UUID;

@Service
public class AccountService {

    private final AppUserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;
    private final String dummyHash;

    public AccountService(AppUserRepository users, PasswordEncoder passwordEncoder, TokenService tokenService) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
        this.dummyHash = passwordEncoder.encode(UUID.randomUUID().toString());
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String username = request.username().trim();
        if (users.existsByUsernameIgnoreCase(username)) {
            throw new UsernameTakenException(username);
        }
        AppUser user;
        try {
            user = users.saveAndFlush(new AppUser(username, passwordEncoder.encode(request.password()), Role.PLAYER));
        } catch (DataIntegrityViolationException e) {
            throw new UsernameTakenException(username);
        }
        return authenticated(user);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        AppUser user = users.findByUsernameIgnoreCase(request.username().trim()).orElse(null);
        String hash = user != null ? user.getPasswordHash() : dummyHash;
        boolean matches = passwordEncoder.matches(request.password(), hash);
        if (user == null || !matches) {
            throw new BadCredentialsException();
        }
        return authenticated(user);
    }

    @Transactional(readOnly = true)
    public UserResponse profile(long userId) {
        return users.findById(userId).map(UserResponse::from).orElseThrow(BadCredentialsException::new);
    }

    private AuthResponse authenticated(AppUser user) {
        IssuedToken token = tokenService.issue(user);
        return new AuthResponse(token.value(), token.expiresAt(), UserResponse.from(user));
    }
}
