package pl.biuroszyfrow;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@Import(TestcontainersConfiguration.class)
class FlywayMigrationTests {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void chapterTableHasExpectedColumns() {
        List<String> columns = jdbcTemplate.queryForList(
                "SELECT column_name FROM information_schema.columns WHERE table_name = 'chapter' ORDER BY ordinal_position",
                String.class);

        assertThat(columns).containsExactly("id", "number", "title", "period", "history_md", "created_at");
    }

    @Test
    void appUserTableHasExpectedColumns() {
        List<String> columns = jdbcTemplate.queryForList(
                "SELECT column_name FROM information_schema.columns WHERE table_name = 'app_user' ORDER BY ordinal_position",
                String.class);

        assertThat(columns).containsExactly("id", "username", "password_hash", "role", "created_at");
    }

    @Test
    void chapterNumberMustBeBetweenOneAndFive() {
        assertThatThrownBy(() -> jdbcTemplate.update(
                "INSERT INTO chapter (number, title, period, history_md) VALUES (6, 'Hors limites', '1939', '')"))
                .isInstanceOf(DataIntegrityViolationException.class);
    }
}
