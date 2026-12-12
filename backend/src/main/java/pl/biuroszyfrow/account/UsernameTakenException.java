package pl.biuroszyfrow.account;

public class UsernameTakenException extends RuntimeException {

    public UsernameTakenException(String username) {
        super("Le nom d'utilisateur « " + username + " » est déjà pris.");
    }
}
