CREATE TABLE chapter (
    id          BIGSERIAL    PRIMARY KEY,
    number      SMALLINT     NOT NULL UNIQUE CHECK (number BETWEEN 1 AND 5),
    title       VARCHAR(200) NOT NULL,
    period      VARCHAR(100) NOT NULL,
    history_md  TEXT         NOT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);
