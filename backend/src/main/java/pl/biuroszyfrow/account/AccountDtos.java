package pl.biuroszyfrow.account;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public final class AccountDtos {

    private AccountDtos() {
    }

    public record RegisterRequest(
            @NotBlank(message = "Le nom d'utilisateur est obligatoire.")
            @Pattern(regexp = "[A-Za-z0-9_.-]{3,30}",
                    message = "Le nom d'utilisateur fait 3 à 30 caractères : lettres sans accent, chiffres, point, tiret ou tiret bas.")
            String username,
            @NotBlank(message = "Le mot de passe est obligatoire.")
            @Size(min = 8, max = 72, message = "Le mot de passe fait entre 8 et 72 caractères.")
            String password) {
    }

    public record LoginRequest(
            @NotBlank(message = "Le nom d'utilisateur est obligatoire.") String username,
            @NotBlank(message = "Le mot de passe est obligatoire.") String password) {
    }

    public record AuthResponse(String token, Instant expiresAt, UserResponse user) {
    }

    public record UserResponse(Long id, String username, Role role, Instant createdAt) {

        public static UserResponse from(AppUser user) {
            return new UserResponse(user.getId(), user.getUsername(), user.getRole(), user.getCreatedAt());
        }
    }
}
