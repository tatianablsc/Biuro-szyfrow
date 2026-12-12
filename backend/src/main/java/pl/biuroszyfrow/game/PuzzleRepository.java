package pl.biuroszyfrow.game;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PuzzleRepository extends JpaRepository<Puzzle, Long> {

    List<Puzzle> findAllByChapterOrderByPositionAsc(Chapter chapter);

    List<Puzzle> findAllByOrderByIdAsc();

    long countByChapter(Chapter chapter);
}
