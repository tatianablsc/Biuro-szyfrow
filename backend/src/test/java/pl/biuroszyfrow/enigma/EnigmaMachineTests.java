package pl.biuroszyfrow.enigma;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class EnigmaMachineTests {

    private static final EnigmaSettings BASIC = EnigmaSettings.of("B", "I II III", "AAA", "");

    @Test
    void neverEncryptsALetterToItself() {
        EnigmaMachine machine = new EnigmaMachine(EnigmaSettings.of("B", "II IV V", "BUL", "AV BS CG DL FU"), "BLA");
        for (int i = 0; i < 2000; i++) {
            char key = Alphabet.toLetter(i * 7);
            assertThat(machine.press(key)).isNotEqualTo(key);
        }
    }

    @Test
    void rightRotorStepsBeforeEachLetter() {
        EnigmaMachine machine = new EnigmaMachine(BASIC, "AAA");
        machine.type("A");
        assertThat(machine.positions()).isEqualTo("AAB");
    }

    @Test
    void middleRotorStepsWhenRightRotorPassesItsNotch() {
        EnigmaMachine machine = new EnigmaMachine(BASIC, "AAU");
        machine.type("AA");
        assertThat(machine.positions()).isEqualTo("ABW");
    }

    @Test
    void middleRotorStepsTwiceInARow() {
        EnigmaMachine machine = new EnigmaMachine(BASIC, "ADU");
        machine.type("A");
        assertThat(machine.positions()).isEqualTo("ADV");
        machine.type("A");
        assertThat(machine.positions()).isEqualTo("AEW");
        machine.type("A");
        assertThat(machine.positions()).isEqualTo("BFX");
    }

    @Test
    void ignoresSpacesAccentsAndPunctuation() {
        String clean = EnigmaMachine.encipher(BASIC, "AAA", "LODZ");
        assertThat(EnigmaMachine.encipher(BASIC, "AAA", "Łódź !")).isEqualTo(clean);
    }

    @Test
    void groupsTextByFive() {
        assertThat(Alphabet.groupByFive("BDZGOWCXLT")).isEqualTo("BDZGO WCXLT");
    }

    @Test
    void rejectsTheSameRotorTwice() {
        assertThatThrownBy(() -> EnigmaSettings.of("B", "I I III", "AAA", ""))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("une seule fois");
    }

    @Test
    void rejectsALetterUsedByTwoCables() {
        assertThatThrownBy(() -> Plugboard.of(List.of("AB", "BC")))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("La lettre B");
    }

    @Test
    void rejectsMoreThanThirteenCables() {
        List<String> pairs = List.of("AB", "CD", "EF", "GH", "IJ", "KL", "MN", "OP", "QR", "ST", "UV", "WX", "YZ", "AZ");
        assertThatThrownBy(() -> Plugboard.of(pairs))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("13");
    }
}
