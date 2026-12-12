package pl.biuroszyfrow.enigma;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

import java.nio.file.Path;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class ReferenceMessagesTests {

    record ReferenceMessage(String name, String source, String reflector, List<String> rotors, String rings,
                            String start, String plugboard, String plaintext, String ciphertext) {

        EnigmaSettings settings() {
            return new EnigmaSettings(ReflectorType.valueOf(reflector), rotors.stream().map(RotorType::valueOf).toList(),
                    rings, Plugboard.parse(plugboard));
        }

        @Override
        public String toString() {
            return name;
        }
    }

    static List<ReferenceMessage> referenceMessages() {
        Path file = Path.of("..", "test-vectors", "enigma-reference-messages.json");
        return JsonMapper.builder().build().readValue(file.toFile(), new TypeReference<>() {
        });
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("referenceMessages")
    void enciphersReferenceMessage(ReferenceMessage message) {
        assertThat(EnigmaMachine.encipher(message.settings(), message.start(), message.plaintext()))
                .isEqualTo(message.ciphertext());
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("referenceMessages")
    void deciphersReferenceMessage(ReferenceMessage message) {
        assertThat(EnigmaMachine.encipher(message.settings(), message.start(), message.ciphertext()))
                .isEqualTo(message.plaintext());
    }
}
