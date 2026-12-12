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

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.util.List;
import java.util.Locale;

@Service
public class PuzzleService {

    private static final JsonMapper JSON = JsonMapper.builder().build();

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
                puzzle.getTitle(), puzzle.getInstructions(),
                puzzle.getCiphertext() == null ? null : Alphabet.groupByFive(puzzle.getCiphertext()),
                readConfig(puzzle), puzzle.getDifficulty(), puzzle.getHints().size());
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
        return isCorrect(findPuzzle(id), answer);
    }

    static boolean isCorrect(Puzzle puzzle, String answer) {
        return normalizeAnswer(answer).equals(normalizeAnswer(puzzle.getSolution()));
    }

    private static String normalizeAnswer(String value) {
        String letters = Alphabet.normalize(value);
        return letters.isEmpty() ? value.trim().toUpperCase(Locale.ROOT) : letters;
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
        puzzle.setChapter(request.chapterNumber() == null ? null : findChapter(request.chapterNumber()));
        puzzle.setPosition(request.position());
        puzzle.setType(request.type());
        puzzle.setTitle(request.title().trim());
        puzzle.setInstructions(request.instructions().trim());
        puzzle.setDifficulty(request.difficulty());
        puzzle.setConfig(request.config() == null || request.config().isNull() ? "{}" : JSON.writeValueAsString(request.config()));
        puzzle.setHints(request.hints() == null ? List.of() : request.hints().stream().map(String::trim)
                .filter(hint -> !hint.isEmpty()).toList());

        if (request.reflector() == null || request.reflector().isBlank()) {
            if (request.solution() == null || request.solution().isBlank()) {
                throw new IllegalArgumentException("Une énigme sans machine doit avoir une solution.");
            }
            puzzle.setSecretSettings(null, null, null, null, null);
            puzzle.setTexts(null, null);
            puzzle.setSolution(request.solution().trim());
            return;
        }

        if (request.rotors() == null || request.rings() == null || request.start() == null) {
            throw new IllegalArgumentException("Une énigme avec machine doit préciser les rotors, les anneaux et la position de départ.");
        }
        String plugboard = request.plugboard() == null ? "" : request.plugboard();
        EnigmaSettings settings = EnigmaSettings.of(request.reflector(), request.rotors(), request.rings(), plugboard);
        String start = request.start().toUpperCase(Locale.ROOT);
        String plaintext = request.plaintext() == null ? "" : Alphabet.normalize(request.plaintext());
        if (plaintext.isEmpty()) {
            throw new IllegalArgumentException("Le texte clair doit contenir au moins une lettre.");
        }
        puzzle.setSecretSettings(settings.reflector().name(), rotorNames(settings), settings.rings(), start,
                settings.plugboard().toString());
        puzzle.setTexts(plaintext, EnigmaMachine.encipher(settings, start, plaintext));
        puzzle.setSolution(request.solution() == null || request.solution().isBlank() ? plaintext : request.solution().trim());
    }

    private static JsonNode readConfig(Puzzle puzzle) {
        return JSON.readTree(puzzle.getConfig());
    }

    private static String rotorNames(EnigmaSettings settings) {
        return String.join(" ", settings.rotors().stream().map(Enum::name).toList());
    }

    private static AdminPuzzleView adminView(Puzzle puzzle) {
        return new AdminPuzzleView(puzzle.getId(), chapterNumber(puzzle), puzzle.getPosition(), puzzle.getType(),
                puzzle.getTitle(), puzzle.getInstructions(), puzzle.getDifficulty(), puzzle.getSecretReflector(),
                puzzle.getSecretRotors(), puzzle.getSecretRings(), puzzle.getSecretStart(), puzzle.getSecretPlugboard(),
                puzzle.getPlaintext(), puzzle.getCiphertext(), puzzle.getSolution(), readConfig(puzzle),
                List.copyOf(puzzle.getHints()));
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
