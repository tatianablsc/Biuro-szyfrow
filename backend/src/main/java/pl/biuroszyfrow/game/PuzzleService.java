package pl.biuroszyfrow.game;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.biuroszyfrow.enigma.Alphabet;
import pl.biuroszyfrow.enigma.EnigmaMachine;
import pl.biuroszyfrow.enigma.EnigmaSettings;
import pl.biuroszyfrow.game.GameDtos.AdminPuzzleView;
import pl.biuroszyfrow.game.GameDtos.ChapterDetail;
import pl.biuroszyfrow.game.GameDtos.ChapterRequest;
import pl.biuroszyfrow.game.GameDtos.ChapterSummary;
import pl.biuroszyfrow.game.GameDtos.HintView;
import pl.biuroszyfrow.game.GameDtos.PuzzleRequest;
import pl.biuroszyfrow.game.GameDtos.PuzzleSummary;
import pl.biuroszyfrow.game.GameDtos.PuzzleView;

import java.util.List;
import java.util.Locale;

@Service
public class PuzzleService {

    private final ChapterRepository chapters;
    private final PuzzleRepository puzzles;

    public PuzzleService(ChapterRepository chapters, PuzzleRepository puzzles) {
        this.chapters = chapters;
        this.puzzles = puzzles;
    }

    @Transactional(readOnly = true)
    public List<ChapterSummary> chapters() {
        return chapters.findAllByOrderByNumberAsc().stream()
                .map(chapter -> new ChapterSummary(chapter.getNumber(), chapter.getTitle(), chapter.getPeriod(),
                        puzzles.countByChapter(chapter)))
                .toList();
    }

    @Transactional(readOnly = true)
    public ChapterDetail chapter(int number) {
        Chapter chapter = findChapter(number);
        List<PuzzleSummary> list = puzzles.findAllByChapterOrderByPositionAsc(chapter).stream()
                .map(PuzzleSummary::from)
                .toList();
        return new ChapterDetail(chapter.getNumber(), chapter.getTitle(), chapter.getPeriod(), chapter.getHistoryMd(), list);
    }

    @Transactional(readOnly = true)
    public PuzzleView puzzle(long id) {
        Puzzle puzzle = findPuzzle(id);
        return new PuzzleView(puzzle.getId(), chapterNumber(puzzle), puzzle.getPosition(), puzzle.getType(),
                puzzle.getTitle(), puzzle.getInstructions(), Alphabet.groupByFive(puzzle.getCiphertext()),
                puzzle.getDifficulty(), puzzle.getHints().size());
    }

    @Transactional(readOnly = true)
    public HintView hint(long id, int index) {
        Puzzle puzzle = findPuzzle(id);
        List<String> hints = puzzle.getHints();
        if (index < 1 || index > hints.size()) {
            throw new NotFoundException("Cette énigme n'a pas d'indice n° " + index + ".");
        }
        return new HintView(index, hints.get(index - 1), hints.size());
    }

    @Transactional(readOnly = true)
    public boolean check(long id, String answer) {
        Puzzle puzzle = findPuzzle(id);
        return Alphabet.normalize(answer).equals(Alphabet.normalize(puzzle.getSolution()));
    }

    @Transactional
    public void updateChapter(int number, ChapterRequest request) {
        findChapter(number).update(request.title().trim(), request.period().trim(), request.historyMd());
    }

    @Transactional(readOnly = true)
    public List<AdminPuzzleView> adminPuzzles() {
        return puzzles.findAllByOrderByIdAsc().stream().map(PuzzleService::adminView).toList();
    }

    @Transactional(readOnly = true)
    public AdminPuzzleView adminPuzzle(long id) {
        return adminView(findPuzzle(id));
    }

    @Transactional
    public AdminPuzzleView create(PuzzleRequest request) {
        Puzzle puzzle = new Puzzle(null);
        apply(puzzle, request);
        return adminView(puzzles.saveAndFlush(puzzle));
    }

    @Transactional
    public AdminPuzzleView update(long id, PuzzleRequest request) {
        Puzzle puzzle = findPuzzle(id);
        apply(puzzle, request);
        return adminView(puzzles.saveAndFlush(puzzle));
    }

    @Transactional
    public void delete(long id) {
        puzzles.delete(findPuzzle(id));
    }

    private void apply(Puzzle puzzle, PuzzleRequest request) {
        String plugboard = request.plugboard() == null ? "" : request.plugboard();
        EnigmaSettings settings = EnigmaSettings.of(request.reflector(), request.rotors(), request.rings(), plugboard);
        String start = request.start().toUpperCase(Locale.ROOT);
        String plaintext = Alphabet.normalize(request.plaintext());
        if (plaintext.isEmpty()) {
            throw new IllegalArgumentException("Le texte clair doit contenir au moins une lettre.");
        }
        String solution = request.solution() == null || request.solution().isBlank()
                ? plaintext
                : request.solution().trim();
        puzzle.setChapter(request.chapterNumber() == null ? null : findChapter(request.chapterNumber()));
        puzzle.setPosition(request.position());
        puzzle.setType(request.type());
        puzzle.setTitle(request.title().trim());
        puzzle.setInstructions(request.instructions().trim());
        puzzle.setDifficulty(request.difficulty());
        puzzle.setSecretSettings(settings.reflector().name(), rotorNames(settings), settings.rings(), start,
                settings.plugboard().toString());
        puzzle.setTexts(plaintext, EnigmaMachine.encipher(settings, start, plaintext));
        puzzle.setSolution(solution);
        puzzle.setHints(request.hints() == null ? List.of() : request.hints().stream().map(String::trim)
                .filter(hint -> !hint.isEmpty()).toList());
    }

    private static String rotorNames(EnigmaSettings settings) {
        return String.join(" ", settings.rotors().stream().map(Enum::name).toList());
    }

    private static AdminPuzzleView adminView(Puzzle puzzle) {
        return new AdminPuzzleView(puzzle.getId(), chapterNumber(puzzle), puzzle.getPosition(), puzzle.getType(),
                puzzle.getTitle(), puzzle.getInstructions(), puzzle.getDifficulty(), puzzle.getSecretReflector(),
                puzzle.getSecretRotors(), puzzle.getSecretRings(), puzzle.getSecretStart(), puzzle.getSecretPlugboard(),
                puzzle.getPlaintext(), puzzle.getCiphertext(), puzzle.getSolution(), List.copyOf(puzzle.getHints()));
    }

    private static Integer chapterNumber(Puzzle puzzle) {
        return puzzle.getChapter() == null ? null : puzzle.getChapter().getNumber();
    }

    private Chapter findChapter(int number) {
        return chapters.findByNumber((short) number)
                .orElseThrow(() -> new NotFoundException("Le chapitre " + number + " n'existe pas."));
    }

    private Puzzle findPuzzle(long id) {
        return puzzles.findById(id)
                .orElseThrow(() -> new NotFoundException("L'énigme " + id + " n'existe pas."));
    }
}
