package pl.biuroszyfrow.progress;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.biuroszyfrow.game.Chapter;
import pl.biuroszyfrow.game.ChapterRepository;
import pl.biuroszyfrow.game.Puzzle;
import pl.biuroszyfrow.game.PuzzleRepository;
import pl.biuroszyfrow.progress.ProgressDtos.ChapterProgress;
import pl.biuroszyfrow.progress.ProgressDtos.ProgressOverview;
import pl.biuroszyfrow.progress.ProgressDtos.PuzzleProgress;

import java.time.Clock;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class ProgressService {

    private final ProgressRepository progress;
    private final ChapterRepository chapters;
    private final PuzzleRepository puzzles;
    private final Clock clock;

    public ProgressService(ProgressRepository progress, ChapterRepository chapters, PuzzleRepository puzzles,
                           Clock clock) {
        this.progress = progress;
        this.chapters = chapters;
        this.puzzles = puzzles;
        this.clock = clock;
    }

    @Transactional
    public void hintRevealed(long userId, long puzzleId, int index) {
        Progress entry = entryFor(userId, puzzleId);
        entry.revealHint(index);
        progress.save(entry);
    }

    @Transactional
    public Integer answered(long userId, long puzzleId, boolean correct) {
        Progress entry = entryFor(userId, puzzleId);
        if (correct) {
            entry.solve(clock.instant());
        } else {
            entry.recordWrongAnswer();
        }
        progress.save(entry);
        return correct ? entry.getScore() : null;
    }

    @Transactional(readOnly = true)
    public ProgressOverview overview(long userId) {
        Map<Long, Progress> byPuzzle = progress.findAllByUserId(userId).stream()
                .collect(Collectors.toMap(Progress::getPuzzleId, Function.identity()));
        List<ChapterProgress> chapterList = new ArrayList<>();
        int totalScore = 0;
        int solved = 0;
        int count = 0;
        for (Chapter chapter : chapters.findAllByOrderByNumberAsc()) {
            List<PuzzleProgress> entries = new ArrayList<>();
            Long resume = null;
            int chapterSolved = 0;
            for (Puzzle puzzle : puzzles.findAllByChapterOrderByPositionAsc(chapter)) {
                Progress entry = byPuzzle.get(puzzle.getId());
                entries.add(toView(puzzle, entry));
                if (entry != null && entry.isSolved()) {
                    chapterSolved++;
                    totalScore += entry.getScore();
                } else if (resume == null) {
                    resume = puzzle.getId();
                }
            }
            solved += chapterSolved;
            count += entries.size();
            chapterList.add(new ChapterProgress(chapter.getNumber(), chapter.getTitle(), chapterSolved, entries.size(),
                    resume, entries));
        }
        return new ProgressOverview(totalScore, solved, count, chapterList);
    }

    @Transactional
    public void reset(long userId) {
        progress.deleteAll(progress.findAllByUserId(userId));
    }

    private Progress entryFor(long userId, long puzzleId) {
        return progress.findByUserIdAndPuzzleId(userId, puzzleId)
                .orElseGet(() -> new Progress(userId, puzzleId, clock.instant()));
    }

    private static PuzzleProgress toView(Puzzle puzzle, Progress entry) {
        if (entry == null) {
            return new PuzzleProgress(puzzle.getId(), puzzle.getPosition(), puzzle.getTitle(), null, 0, 0, null, null,
                    null);
        }
        return new PuzzleProgress(puzzle.getId(), puzzle.getPosition(), puzzle.getTitle(), entry.getStatus(),
                entry.getHintsUsed(), entry.getWrongAttempts(), entry.getScore(), entry.getSeconds(),
                entry.getSolvedAt());
    }
}
