package pl.biuroszyfrow.account;

public class BadCredentialsException extends RuntimeException {

    public BadCredentialsException() {
        super("Nom d'utilisateur ou mot de passe incorrect.");
    }
}
