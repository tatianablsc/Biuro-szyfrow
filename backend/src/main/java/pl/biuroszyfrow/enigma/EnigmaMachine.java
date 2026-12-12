package pl.biuroszyfrow.enigma;

public final class EnigmaMachine {

    private static final int LEFT = 0;
    private static final int MIDDLE = 1;
    private static final int RIGHT = 2;

    private final EnigmaSettings settings;
    private final int[] positions = new int[3];

    public EnigmaMachine(EnigmaSettings settings, String startPositions) {
        this.settings = settings;
        String letters = Alphabet.normalize(startPositions);
        if (letters.length() != 3) {
            throw new IllegalArgumentException("La position de départ comporte trois lettres.");
        }
        for (int slot = 0; slot < 3; slot++) {
            positions[slot] = Alphabet.toIndex(letters.charAt(slot));
        }
    }

    public static String encipher(EnigmaSettings settings, String startPositions, String text) {
        return new EnigmaMachine(settings, startPositions).type(text);
    }

    public String positions() {
        StringBuilder letters = new StringBuilder(3);
        for (int position : positions) {
            letters.append(Alphabet.toLetter(position));
        }
        return letters.toString();
    }

    public String type(String text) {
        String letters = Alphabet.normalize(text);
        StringBuilder output = new StringBuilder(letters.length());
        for (char key : letters.toCharArray()) {
            output.append(press(key));
        }
        return output.toString();
    }

    public char press(char key) {
        step();
        int signal = settings.plugboard().swap(Alphabet.toIndex(key));
        signal = throughRotor(RIGHT, signal, true);
        signal = throughRotor(MIDDLE, signal, true);
        signal = throughRotor(LEFT, signal, true);
        signal = settings.reflector().reflect(signal);
        signal = throughRotor(LEFT, signal, false);
        signal = throughRotor(MIDDLE, signal, false);
        signal = throughRotor(RIGHT, signal, false);
        return Alphabet.toLetter(settings.plugboard().swap(signal));
    }

    private void step() {
        boolean middleAtNotch = rotor(MIDDLE).isAtNotch(positions[MIDDLE]);
        boolean rightAtNotch = rotor(RIGHT).isAtNotch(positions[RIGHT]);
        if (middleAtNotch) {
            positions[LEFT] = Alphabet.mod(positions[LEFT] + 1, Alphabet.SIZE);
        }
        if (middleAtNotch || rightAtNotch) {
            positions[MIDDLE] = Alphabet.mod(positions[MIDDLE] + 1, Alphabet.SIZE);
        }
        positions[RIGHT] = Alphabet.mod(positions[RIGHT] + 1, Alphabet.SIZE);
    }

    private int throughRotor(int slot, int contact, boolean forward) {
        int offset = positions[slot] - settings.ring(slot);
        int entry = Alphabet.mod(contact + offset, Alphabet.SIZE);
        int exit = forward ? rotor(slot).forward(entry) : rotor(slot).backward(entry);
        return Alphabet.mod(exit - offset, Alphabet.SIZE);
    }

    private RotorType rotor(int slot) {
        return settings.rotors().get(slot);
    }
}
