package pl.biuroszyfrow.game;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import pl.biuroszyfrow.game.GameDtos.AdminPuzzleView;
import pl.biuroszyfrow.game.GameDtos.ChapterRequest;
import pl.biuroszyfrow.game.GameDtos.PuzzleRequest;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminGameController {

    private final PuzzleService service;

    public AdminGameController(PuzzleService service) {
        this.service = service;
    }

    @PutMapping("/chapters/{number}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void updateChapter(@PathVariable int number, @Valid @RequestBody ChapterRequest request) {
        service.updateChapter(number, request);
    }

    @GetMapping("/puzzles")
    public List<AdminPuzzleView> puzzles() {
        return service.adminPuzzles();
    }

    @GetMapping("/puzzles/{id}")
    public AdminPuzzleView puzzle(@PathVariable long id) {
        return service.adminPuzzle(id);
    }

    @PostMapping("/puzzles")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminPuzzleView create(@Valid @RequestBody PuzzleRequest request) {
        return service.create(request);
    }

    @PutMapping("/puzzles/{id}")
    public AdminPuzzleView update(@PathVariable long id, @Valid @RequestBody PuzzleRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/puzzles/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable long id) {
        service.delete(id);
    }
}
