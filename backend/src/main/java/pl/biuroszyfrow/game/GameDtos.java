package pl.biuroszyfrow.game;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import tools.jackson.databind.JsonNode;

import java.util.List;

public final class GameDtos {

    private GameDtos() {
    }

    public record ChapterSummary(int number, String title, String period, long puzzleCount) {
    }

    public record ChapterDetail(int number, String title, String period, String historyMd, List<PuzzleSummary> puzzles) {
    }

    public record PuzzleSummary(long id, int position, PuzzleType type, String title, int difficulty) {

        static PuzzleSummary from(Puzzle puzzle) {
            return new PuzzleSummary(puzzle.getId(), puzzle.getPosition(), puzzle.getType(), puzzle.getTitle(),
                    puzzle.getDifficulty());
        }
    }

    public record PuzzleView(long id, Integer chapterNumber, int position, PuzzleType type, String title,
                             String instructions, String ciphertext, JsonNode config, int difficulty, int hintCount) {
    }

    public record HintView(int index, String text, int hintCount) {
    }

    public record AnswerRequest(@NotNull(message = "La réponse est obligatoire.") String answer) {
    }

    public record AnswerResult(boolean correct, Integer score) {
    }

    public record ChapterRequest(
            @NotBlank(message = "Le titre est obligatoire.") @Size(max = 200) String title,
            @NotBlank(message = "La période est obligatoire.") @Size(max = 100) String period,
            @NotNull(message = "Le texte historique est obligatoire.") String historyMd) {
    }

    public record PuzzleRequest(
            Integer chapterNumber,
            @Min(1) int position,
            @NotNull(message = "Le type est obligatoire.") PuzzleType type,
            @NotBlank(message = "Le titre est obligatoire.") @Size(max = 200) String title,
            @NotBlank(message = "La consigne est obligatoire.") String instructions,
            @Min(1) @Max(5) int difficulty,
            @Pattern(regexp = "[ABC]", message = "Le réflecteur est A, B ou C.") String reflector,
            String rotors,
            @Pattern(regexp = "[A-Za-z]{3}", message = "Les anneaux s'écrivent avec trois lettres.") String rings,
            @Pattern(regexp = "[A-Za-z]{3}", message = "La position de départ s'écrit avec trois lettres.") String start,
            String plugboard,
            String plaintext,
            String solution,
            JsonNode config,
            List<String> hints) {
    }

    public record AdminPuzzleView(long id, Integer chapterNumber, int position, PuzzleType type, String title,
                                  String instructions, int difficulty, String reflector, String rotors, String rings,
                                  String start, String plugboard, String plaintext, String ciphertext, String solution,
                                  JsonNode config, List<String> hints) {
    }
}
