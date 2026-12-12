package pl.biuroszyfrow.game;

import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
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
import pl.biuroszyfrow.progress.ProgressService;

import java.util.List;

@RestController
@RequestMapping("/api")
public class GameController {

    private final PuzzleService service;
    private final ProgressService progress;

    public GameController(PuzzleService service, ProgressService progress) {
        this.service = service;
        this.progress = progress;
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
    public HintView hint(@PathVariable long id, @PathVariable int index, @AuthenticationPrincipal Jwt jwt) {
        HintView hint = service.hint(id, index);
        if (jwt != null) {
            progress.hintRevealed(Long.parseLong(jwt.getSubject()), id, index);
        }
        return hint;
    }

    @PostMapping("/puzzles/{id}/answer")
    public AnswerResult answer(@PathVariable long id, @Valid @RequestBody AnswerRequest request,
                               @AuthenticationPrincipal Jwt jwt) {
        boolean correct = service.check(id, request.answer());
        Integer score = jwt == null ? null : progress.answered(Long.parseLong(jwt.getSubject()), id, correct);
        return new AnswerResult(correct, score);
    }
}
