package pl.biuroszyfrow.enigma;

public enum RotorType {
    I("EKMFLGDQVZNTOWYHXUSPAIBRCJ", 'Q'),
    II("AJDKSIRUXBLHWTMCQGZNPYFVOE", 'E'),
    III("BDFHJLCPRTXVZNYEIWGAKMUSQO", 'V'),
    IV("ESOVPZJAYQUIRHXLNFTGKDCMWB", 'J'),
    V("VZBRGITYUPSDNHLXAWMJQOFECK", 'Z');

    private final int[] forward = new int[Alphabet.SIZE];
    private final int[] backward = new int[Alphabet.SIZE];
    private final char notch;

    RotorType(String wiring, char notch) {
        for (int i = 0; i < Alphabet.SIZE; i++) {
            int target = Alphabet.toIndex(wiring.charAt(i));
            forward[i] = target;
            backward[target] = i;
        }
        this.notch = notch;
    }

    public char notch() {
        return notch;
    }

    public boolean isAtNotch(int position) {
        return Alphabet.toLetter(position) == notch;
    }

    int forward(int contact) {
        return forward[contact];
    }

    int backward(int contact) {
        return backward[contact];
    }
}
