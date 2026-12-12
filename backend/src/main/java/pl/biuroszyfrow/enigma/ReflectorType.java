package pl.biuroszyfrow.enigma;

public enum ReflectorType {
    A("EJMZALYXVBWFCRQUONTSPIKHGD"),
    B("YRUHQSLDPXNGOKMIEBFZCWVJAT"),
    C("FVPJIAOYEDRZXWGCTKUQSBNMHL");

    private final int[] wiring = new int[Alphabet.SIZE];

    ReflectorType(String letters) {
        for (int i = 0; i < Alphabet.SIZE; i++) {
            wiring[i] = Alphabet.toIndex(letters.charAt(i));
        }
    }

    int reflect(int contact) {
        return wiring[contact];
    }
}
