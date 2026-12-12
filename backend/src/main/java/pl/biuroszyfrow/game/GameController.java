package pl.biuroszyfrow.game;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pl.biuroszyfrow.game.GameDtos.AnswerRequest;
import pl.biuroszyfrow.game.GameDtos.AnswerResult;
import pl.biuroszyfrow.game.GameDtos.ChapterDetail;
import pl.biuroszyfrow.game.GameDtos.ChapterSummary;
import pl.biuroszyfrow.game.GameDtos.HintView;
import pl.biuroszyfrow.game.GameDtos.PuzzleView;

import java.util.List;

@RestController
@RequestMapping("/api")
public class GameController {

    private final PuzzleService service;

    public GameController(PuzzleService service) {
        this.service = service;
    }

    @GetMapping("/chapters")
    public List<ChapterSummary> chapters() {
        return service.chapters();
    }

    @GetMapping("/chapters/{number}")
    public ChapterDetail chapter(@PathVariable int number) {
        return service.chapter(number);
    }

    @GetMapping("/puzzles/{id}")
    public PuzzleView puzzle(@PathVariable long id) {
        return service.puzzle(id);
    }

    @GetMapping("/puzzles/{id}/hints/{index}")
    public HintView hint(@PathVariable long id, @PathVariable int index) {
        return service.hint(id, index);
    }

    @PostMapping("/puzzles/{id}/answer")
    public AnswerResult answer(@PathVariable long id, @Valid @RequestBody AnswerRequest request) {
        return new AnswerResult(service.check(id, request.answer()));
    }
}
