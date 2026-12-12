package pl.biuroszyfrow.game;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "puzzle")
public class Puzzle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "chapter_id")
    private Chapter chapter;

    @Column(nullable = false)
    private short position;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private PuzzleType type;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false)
    private String instructions;

    @Column(nullable = false)
    private short difficulty;

    @Column(name = "secret_reflector", length = 1)
    private String secretReflector;

    @Column(name = "secret_rotors", length = 20)
    private String secretRotors;

    @Column(name = "secret_rings", length = 3)
    private String secretRings;

    @Column(name = "secret_start", length = 3)
    private String secretStart;

    @Column(name = "secret_plugboard", length = 40)
    private String secretPlugboard;

    @Column
    private String plaintext;

    @Column
    private String ciphertext;

    @Column(nullable = false)
    private String solution;

    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(nullable = false, columnDefinition = "text[]")
    private List<String> hints = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(nullable = false, columnDefinition = "jsonb")
    private String config = "{}";

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    protected Puzzle() {
    }

    public Puzzle(Chapter chapter) {
        this.chapter = chapter;
    }

    public Long getId() {
        return id;
    }

    public Chapter getChapter() {
        return chapter;
    }

    public void setChapter(Chapter chapter) {
        this.chapter = chapter;
    }

    public int getPosition() {
        return position;
    }

    public void setPosition(int position) {
        this.position = (short) position;
    }

    public PuzzleType getType() {
        return type;
    }

    public void setType(PuzzleType type) {
        this.type = type;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }

    public int getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(int difficulty) {
        this.difficulty = (short) difficulty;
    }

    public String getSecretReflector() {
        return secretReflector;
    }

    public String getSecretRotors() {
        return secretRotors;
    }

    public String getSecretRings() {
        return secretRings;
    }

    public String getSecretStart() {
        return secretStart;
    }

    public String getSecretPlugboard() {
        return secretPlugboard;
    }

    public void setSecretSettings(String reflector, String rotors, String rings, String start, String plugboard) {
        this.secretReflector = reflector;
        this.secretRotors = rotors;
        this.secretRings = rings;
        this.secretStart = start;
        this.secretPlugboard = plugboard;
    }

    public String getPlaintext() {
        return plaintext;
    }

    public String getCiphertext() {
        return ciphertext;
    }

    public void setTexts(String plaintext, String ciphertext) {
        this.plaintext = plaintext;
        this.ciphertext = ciphertext;
    }

    public String getSolution() {
        return solution;
    }

    public void setSolution(String solution) {
        this.solution = solution;
    }

    public String getConfig() {
        return config;
    }

    public void setConfig(String config) {
        this.config = config;
    }

    public boolean usesMachine() {
        return secretReflector != null;
    }

    public List<String> getHints() {
        return hints;
    }

    public void setHints(List<String> hints) {
        this.hints = new ArrayList<>(hints);
    }
}
