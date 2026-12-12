package pl.biuroszyfrow.enigma;

import java.text.Normalizer;
import java.util.Locale;

public final class Alphabet {

    public static final String LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    public static final int SIZE = 26;

    private Alphabet() {
    }

    public static int toIndex(char letter) {
        char upper = Character.toUpperCase(letter);
        if (upper < 'A' || upper > 'Z') {
            throw new IllegalArgumentException("Lettre invalide : " + letter);
        }
        return upper - 'A';
    }

    public static char toLetter(int index) {
        return (char) ('A' + mod(index, SIZE));
    }

    public static int mod(int value, int modulus) {
        return ((value % modulus) + modulus) % modulus;
    }

    public static String normalize(String text) {
        String upper = Normalizer.normalize(text, Normalizer.Form.NFD).toUpperCase(Locale.ROOT)
                .replace('Ł', 'L')
                .replace("ß", "SS");
        StringBuilder letters = new StringBuilder(upper.length());
        for (char c : upper.toCharArray()) {
            if (c >= 'A' && c <= 'Z') {
                letters.append(c);
            }
        }
        return letters.toString();
    }

    public static String groupByFive(String text) {
        StringBuilder grouped = new StringBuilder();
        for (int i = 0; i < text.length(); i++) {
            if (i > 0 && i % 5 == 0) {
                grouped.append(' ');
            }
            grouped.append(text.charAt(i));
        }
        return grouped.toString();
    }
}
