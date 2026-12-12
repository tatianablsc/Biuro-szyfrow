ALTER TABLE puzzle
    ALTER COLUMN secret_reflector DROP NOT NULL,
    ALTER COLUMN secret_rotors DROP NOT NULL,
    ALTER COLUMN secret_rings DROP NOT NULL,
    ALTER COLUMN secret_start DROP NOT NULL,
    ALTER COLUMN secret_plugboard DROP NOT NULL,
    ALTER COLUMN plaintext DROP NOT NULL,
    ALTER COLUMN ciphertext DROP NOT NULL,
    ADD COLUMN config JSONB NOT NULL DEFAULT '{}';

ALTER TABLE puzzle DROP CONSTRAINT puzzle_type_check;
ALTER TABLE puzzle ADD CONSTRAINT puzzle_type_check CHECK (type ~ '^[A-Z][A-Z_]{1,19}$');
