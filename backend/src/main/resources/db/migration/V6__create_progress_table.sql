CREATE TABLE progress (
    id                  BIGSERIAL    PRIMARY KEY,
    user_id             BIGINT       NOT NULL REFERENCES app_user (id) ON DELETE CASCADE,
    puzzle_id           BIGINT       NOT NULL REFERENCES puzzle (id) ON DELETE CASCADE,
    status              VARCHAR(20)  NOT NULL DEFAULT 'IN_PROGRESS' CHECK (status IN ('IN_PROGRESS', 'SOLVED')),
    hints_used          SMALLINT     NOT NULL DEFAULT 0,
    wrong_attempts      INTEGER      NOT NULL DEFAULT 0,
    score               INTEGER,
    started_at          TIMESTAMPTZ  NOT NULL DEFAULT now(),
    solved_at           TIMESTAMPTZ,
    UNIQUE (user_id, puzzle_id)
);

CREATE INDEX progress_user_idx ON progress (user_id);
