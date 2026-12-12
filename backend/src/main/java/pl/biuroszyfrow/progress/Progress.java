package pl.biuroszyfrow.progress;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Duration;
import java.time.Instant;

@Entity
@Table(name = "progress")
public class Progress {

    public static final int MAX_SCORE = 100;
    public static final int MIN_SCORE = 10;
    public static final int HINT_PENALTY = 20;
    public static final int WRONG_ANSWER_PENALTY = 5;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private long userId;

    @Column(name = "puzzle_id", nullable = false)
    private long puzzleId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ProgressStatus status = ProgressStatus.IN_PROGRESS;

    @Column(name = "hints_used", nullable = false)
    private short hintsUsed;

    @Column(name = "wrong_attempts", nullable = false)
    private int wrongAttempts;

    @Column
    private Integer score;

    @Column(name = "started_at", nullable = false, updatable = false)
    private Instant startedAt;

    @Column(name = "solved_at")
    private Instant solvedAt;

    protected Progress() {
    }

    public Progress(long userId, long puzzleId, Instant startedAt) {
        this.userId = userId;
        this.puzzleId = puzzleId;
        this.startedAt = startedAt;
    }

    public boolean isSolved() {
        return status == ProgressStatus.SOLVED;
    }

    public void revealHint(int index) {
        if (!isSolved() && index > hintsUsed) {
            hintsUsed = (short) index;
        }
    }

    public void recordWrongAnswer() {
        if (!isSolved()) {
            wrongAttempts++;
        }
    }

    public void solve(Instant now) {
        if (isSolved()) {
            return;
        }
        status = ProgressStatus.SOLVED;
        solvedAt = now;
        score = Math.max(MIN_SCORE, MAX_SCORE - HINT_PENALTY * hintsUsed - WRONG_ANSWER_PENALTY * wrongAttempts);
    }

    public Long getSeconds() {
        return solvedAt == null ? null : Duration.between(startedAt, solvedAt).toSeconds();
    }

    public long getUserId() {
        return userId;
    }

    public long getPuzzleId() {
        return puzzleId;
    }

    public ProgressStatus getStatus() {
        return status;
    }

    public int getHintsUsed() {
        return hintsUsed;
    }

    public int getWrongAttempts() {
        return wrongAttempts;
    }

    public Integer getScore() {
        return score;
    }

    public Instant getStartedAt() {
        return startedAt;
    }

    public Instant getSolvedAt() {
        return solvedAt;
    }
}
