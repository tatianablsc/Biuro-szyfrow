package pl.biuroszyfrow.enigma;

import java.util.Arrays;
import java.util.List;
import java.util.Objects;

public record EnigmaSettings(ReflectorType reflector, List<RotorType> rotors, String rings, Plugboard plugboard) {

    public EnigmaSettings {
        Objects.requireNonNull(reflector, "Le réflecteur est obligatoire.");
        Objects.requireNonNull(rotors, "Les rotors sont obligatoires.");
        Objects.requireNonNull(rings, "Les réglages d'anneau sont obligatoires.");
        Objects.requireNonNull(plugboard, "Le tableau de connexions est obligatoire.");
        rotors = List.copyOf(rotors);
        if (rotors.size() != 3) {
            throw new IllegalArgumentException("La machine utilise exactement trois rotors.");
        }
        if (rotors.stream().distinct().count() != 3) {
            throw new IllegalArgumentException("Chaque rotor ne peut être monté qu'une seule fois.");
        }
        rings = Alphabet.normalize(rings);
        if (rings.length() != 3) {
            throw new IllegalArgumentException("Il faut trois réglages d'anneau, de A à Z.");
        }
    }

    public static EnigmaSettings of(String reflector, String rotors, String rings, String plugboard) {
        List<RotorType> types = Arrays.stream(rotors.trim().split("[\\s,-]+"))
                .map(RotorType::valueOf)
                .toList();
        return new EnigmaSettings(ReflectorType.valueOf(reflector.trim()), types, rings, Plugboard.parse(plugboard));
    }

    int ring(int slot) {
        return Alphabet.toIndex(rings.charAt(slot));
    }
}
