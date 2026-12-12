package pl.biuroszyfrow.progress;

import java.time.Instant;
import java.util.List;

public final class ProgressDtos {

    private ProgressDtos() {
    }

    public record ProgressOverview(int totalScore, int solvedCount, int puzzleCount, List<ChapterProgress> chapters) {
    }

    public record ChapterProgress(int number, String title, int solvedCount, int puzzleCount, Long resumePuzzleId,
                                  List<PuzzleProgress> puzzles) {
    }

    public record PuzzleProgress(long puzzleId, int position, String title, ProgressStatus status, int hintsUsed,
                                 int wrongAttempts, Integer score, Long seconds, Instant solvedAt) {
    }
}
