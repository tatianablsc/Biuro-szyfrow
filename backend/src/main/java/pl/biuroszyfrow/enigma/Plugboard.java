package pl.biuroszyfrow.enigma;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public final class Plugboard {

    public static final int MAX_PAIRS = 13;

    private final List<String> pairs;
    private final int[] map = new int[Alphabet.SIZE];

    private Plugboard(List<String> pairs) {
        this.pairs = List.copyOf(pairs);
        for (int i = 0; i < Alphabet.SIZE; i++) {
            map[i] = i;
        }
        for (String pair : this.pairs) {
            int a = Alphabet.toIndex(pair.charAt(0));
            int b = Alphabet.toIndex(pair.charAt(1));
            map[a] = b;
            map[b] = a;
        }
    }

    public static Plugboard empty() {
        return new Plugboard(List.of());
    }

    public static Plugboard of(List<String> pairs) {
        if (pairs.size() > MAX_PAIRS) {
            throw new IllegalArgumentException("Le tableau de connexions accepte au plus " + MAX_PAIRS + " câbles.");
        }
        boolean[] used = new boolean[Alphabet.SIZE];
        List<String> normalized = new ArrayList<>(pairs.size());
        for (String raw : pairs) {
            String pair = raw.toUpperCase(Locale.ROOT);
            if (!pair.matches("[A-Z]{2}")) {
                throw new IllegalArgumentException("Paire invalide : « " + raw + " ». Une paire est formée de deux lettres.");
            }
            if (pair.charAt(0) == pair.charAt(1)) {
                throw new IllegalArgumentException("Paire invalide : « " + raw + " ». Une lettre ne peut pas être reliée à elle-même.");
            }
            for (char letter : pair.toCharArray()) {
                int index = Alphabet.toIndex(letter);
                if (used[index]) {
                    throw new IllegalArgumentException("La lettre " + letter + " est utilisée par deux câbles.");
                }
                used[index] = true;
            }
            normalized.add(pair);
        }
        return new Plugboard(normalized);
    }

    public static Plugboard parse(String text) {
        List<String> pairs = new ArrayList<>();
        for (String part : text.toUpperCase(Locale.ROOT).split("[^A-Z]+")) {
            if (!part.isEmpty()) {
                pairs.add(part);
            }
        }
        return of(pairs);
    }

    public List<String> pairs() {
        return pairs;
    }

    int swap(int contact) {
        return map[contact];
    }

    @Override
    public String toString() {
        return String.join(" ", pairs);
    }
}
