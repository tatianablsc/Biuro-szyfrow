package pl.biuroszyfrow.progress;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProgressRepository extends JpaRepository<Progress, Long> {

    Optional<Progress> findByUserIdAndPuzzleId(long userId, long puzzleId);

    List<Progress> findAllByUserId(long userId);
}
