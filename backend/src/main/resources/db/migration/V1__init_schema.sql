CREATE EXTENSION IF NOT EXISTS unaccent;

CREATE OR REPLACE FUNCTION immutable_unaccent(text)
RETURNS text
LANGUAGE sql
IMMUTABLE PARALLEL SAFE STRICT
AS $$
  SELECT unaccent($1);
$$;

-- 1. Content Tables
CREATE TABLE modules (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(16) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    project_title VARCHAR(255),
    project_description TEXT
);

CREATE TABLE days (
    id BIGSERIAL PRIMARY KEY,
    module_id BIGINT REFERENCES modules(id) ON DELETE SET NULL,
    day_number INTEGER NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(32) NOT NULL CHECK (type IN ('learn', 'review', 'project', 'capstone', 'exam')),
    week INTEGER NOT NULL,
    duration_minutes INTEGER NOT NULL DEFAULT 270,
    objectives JSONB NOT NULL DEFAULT '[]'::jsonb,
    prerequisites JSONB NOT NULL DEFAULT '[]'::jsonb,
    cost_warning_md TEXT,
    theory_md TEXT NOT NULL DEFAULT '',
    walkthrough_md TEXT NOT NULL DEFAULT '',
    summary_md TEXT NOT NULL DEFAULT '',
    next_day_note_md TEXT NOT NULL DEFAULT '',
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('simple', immutable_unaccent(coalesce(title, '') || ' ' || coalesce(theory_md, '') || ' ' || coalesce(walkthrough_md, '') || ' ' || coalesce(summary_md, '')))
    ) STORED
);
CREATE INDEX idx_days_module_id ON days(module_id);
CREATE INDEX idx_days_week ON days(week);
CREATE INDEX idx_days_search_vector ON days USING GIN(search_vector);

CREATE TABLE labs (
    id BIGSERIAL PRIMARY KEY,
    day_id BIGINT NOT NULL UNIQUE REFERENCES days(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    objective_md TEXT NOT NULL DEFAULT '',
    requirements_md TEXT NOT NULL DEFAULT '',
    verify_md TEXT NOT NULL DEFAULT '',
    solution_md TEXT NOT NULL DEFAULT ''
);

CREATE TABLE exercises (
    id BIGSERIAL PRIMARY KEY,
    day_id BIGINT NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    order_index INTEGER NOT NULL,
    level VARCHAR(32) NOT NULL CHECK (level IN ('basic', 'medium', 'advanced', 'debug', 'scenario', 'project', 'weekly')),
    title VARCHAR(255) NOT NULL,
    prompt_md TEXT NOT NULL,
    criteria JSONB NOT NULL DEFAULT '[]'::jsonb,
    hint1 TEXT NOT NULL DEFAULT '',
    hint2 TEXT NOT NULL DEFAULT '',
    solution_md TEXT NOT NULL,
    explanation_md TEXT NOT NULL DEFAULT '',
    verify_md TEXT NOT NULL DEFAULT '',
    pitfalls_md TEXT NOT NULL DEFAULT '',
    alternative_md TEXT NOT NULL DEFAULT '',
    extension_md TEXT NOT NULL DEFAULT '',
    is_supplement BOOLEAN NOT NULL DEFAULT FALSE,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('simple', immutable_unaccent(coalesce(title, '') || ' ' || coalesce(prompt_md, '')))
    ) STORED,
    UNIQUE(day_id, order_index)
);
CREATE INDEX idx_exercises_day_id ON exercises(day_id);
CREATE INDEX idx_exercises_level ON exercises(level);
CREATE INDEX idx_exercises_search_vector ON exercises USING GIN(search_vector);

CREATE TABLE mindset_items (
    id BIGSERIAL PRIMARY KEY,
    day_id BIGINT NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    order_index INTEGER NOT NULL,
    category VARCHAR(64) NOT NULL,
    question_md TEXT NOT NULL,
    reflection_md TEXT NOT NULL DEFAULT '',
    suggested_answer_md TEXT NOT NULL DEFAULT '',
    UNIQUE(day_id, order_index)
);
CREATE INDEX idx_mindset_items_day_id ON mindset_items(day_id);

CREATE TABLE quiz_questions (
    id BIGSERIAL PRIMARY KEY,
    day_id BIGINT NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    order_index INTEGER NOT NULL,
    type VARCHAR(32) NOT NULL CHECK (type IN ('single', 'multi', 'truefalse', 'fill', 'order', 'match')),
    level VARCHAR(32) NOT NULL CHECK (level IN ('remember', 'understand', 'apply', 'analyze')),
    question_md TEXT NOT NULL,
    payload JSONB NOT NULL,
    explanation_md TEXT NOT NULL DEFAULT '',
    UNIQUE(day_id, order_index)
);
CREATE INDEX idx_quiz_questions_day_id ON quiz_questions(day_id);

CREATE TABLE flashcards (
    id BIGSERIAL PRIMARY KEY,
    day_id BIGINT NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    order_index INTEGER NOT NULL,
    front_md TEXT NOT NULL,
    back_md TEXT NOT NULL,
    tags JSONB NOT NULL DEFAULT '[]'::jsonb,
    UNIQUE(day_id, order_index)
);
CREATE INDEX idx_flashcards_day_id ON flashcards(day_id);

CREATE TABLE interview_questions (
    id BIGSERIAL PRIMARY KEY,
    day_id BIGINT NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    order_index INTEGER NOT NULL,
    question_md TEXT NOT NULL,
    answer_md TEXT NOT NULL,
    difficulty VARCHAR(32) NOT NULL DEFAULT 'medium',
    tags JSONB NOT NULL DEFAULT '[]'::jsonb,
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('simple', immutable_unaccent(coalesce(question_md, '') || ' ' || coalesce(answer_md, '')))
    ) STORED,
    UNIQUE(day_id, order_index)
);
CREATE INDEX idx_interview_questions_day_id ON interview_questions(day_id);
CREATE INDEX idx_interview_questions_search_vector ON interview_questions USING GIN(search_vector);

CREATE TABLE glossary_terms (
    id BIGSERIAL PRIMARY KEY,
    term VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(128) NOT NULL DEFAULT 'General',
    definition_md TEXT NOT NULL,
    day_number INTEGER,
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('simple', immutable_unaccent(coalesce(term, '') || ' ' || coalesce(definition_md, '')))
    ) STORED
);
CREATE INDEX idx_glossary_search_vector ON glossary_terms USING GIN(search_vector);

CREATE TABLE cheatsheet_entries (
    id BIGSERIAL PRIMARY KEY,
    tool VARCHAR(128) NOT NULL,
    command VARCHAR(512) NOT NULL,
    description_md TEXT NOT NULL,
    example_md TEXT NOT NULL DEFAULT '',
    day_number INTEGER,
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('simple', immutable_unaccent(coalesce(tool, '') || ' ' || coalesce(command, '') || ' ' || coalesce(description_md, '')))
    ) STORED,
    UNIQUE(tool, command)
);
CREATE INDEX idx_cheatsheet_tool ON cheatsheet_entries(tool);
CREATE INDEX idx_cheatsheet_search_vector ON cheatsheet_entries USING GIN(search_vector);

CREATE TABLE resources (
    id BIGSERIAL PRIMARY KEY,
    day_id BIGINT NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    order_index INTEGER NOT NULL,
    title VARCHAR(255) NOT NULL,
    source_path VARCHAR(512) NOT NULL,
    resource_type VARCHAR(64) NOT NULL DEFAULT 'handout',
    note TEXT,
    UNIQUE(day_id, order_index)
);
CREATE INDEX idx_resources_day_id ON resources(day_id);

-- 2. Progress Tables
CREATE TABLE learners (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(64) NOT NULL UNIQUE,
    display_name VARCHAR(128) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO learners (id, username, display_name)
VALUES (1, 'default', 'DevOps Learner')
ON CONFLICT (username) DO NOTHING;

SELECT setval('learners_id_seq', GREATEST((SELECT MAX(id) FROM learners), 1));

CREATE TABLE day_progress (
    id BIGSERIAL PRIMARY KEY,
    learner_id BIGINT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
    day_id BIGINT NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    notes_md TEXT,
    UNIQUE(learner_id, day_id)
);
CREATE INDEX idx_day_progress_learner ON day_progress(learner_id);

CREATE TABLE exercise_progress (
    id BIGSERIAL PRIMARY KEY,
    learner_id BIGINT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
    exercise_id BIGINT NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    user_answer_md TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(learner_id, exercise_id)
);
CREATE INDEX idx_exercise_progress_learner ON exercise_progress(learner_id);

CREATE TABLE exam_sessions (
    id BIGSERIAL PRIMARY KEY,
    learner_id BIGINT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
    scope_type VARCHAR(32) NOT NULL CHECK (scope_type IN ('module', 'final')),
    scope_id VARCHAR(64) NOT NULL,
    duration_limit_seconds INTEGER NOT NULL,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    submitted_at TIMESTAMPTZ,
    status VARCHAR(32) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted', 'expired')),
    question_ids JSONB NOT NULL DEFAULT '[]'::jsonb
);
CREATE INDEX idx_exam_sessions_learner ON exam_sessions(learner_id);

CREATE TABLE quiz_attempts (
    id BIGSERIAL PRIMARY KEY,
    learner_id BIGINT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
    scope_type VARCHAR(32) NOT NULL CHECK (scope_type IN ('day', 'module', 'final')),
    scope_id VARCHAR(64) NOT NULL,
    exam_session_id BIGINT REFERENCES exam_sessions(id) ON DELETE SET NULL,
    total_questions INTEGER NOT NULL,
    correct_count INTEGER NOT NULL,
    score_percent NUMERIC(5,2) NOT NULL,
    duration_seconds INTEGER NOT NULL DEFAULT 0,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_quiz_attempts_learner ON quiz_attempts(learner_id);
CREATE INDEX idx_quiz_attempts_scope ON quiz_attempts(scope_type, scope_id);

CREATE TABLE quiz_attempt_answers (
    id BIGSERIAL PRIMARY KEY,
    attempt_id BIGINT NOT NULL REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    question_id BIGINT NOT NULL REFERENCES quiz_questions(id) ON DELETE CASCADE,
    user_answer JSONB,
    is_correct BOOLEAN NOT NULL
);
CREATE INDEX idx_quiz_attempt_answers_attempt ON quiz_attempt_answers(attempt_id);

CREATE TABLE flashcard_reviews (
    id BIGSERIAL PRIMARY KEY,
    learner_id BIGINT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
    flashcard_id BIGINT NOT NULL REFERENCES flashcards(id) ON DELETE CASCADE,
    box_number INTEGER NOT NULL DEFAULT 1 CHECK (box_number BETWEEN 1 AND 5),
    next_review_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_reviewed_at TIMESTAMPTZ,
    review_count INTEGER NOT NULL DEFAULT 0,
    UNIQUE(learner_id, flashcard_id)
);
CREATE INDEX idx_flashcard_reviews_due ON flashcard_reviews(learner_id, next_review_at);

CREATE TABLE study_activity (
    id BIGSERIAL PRIMARY KEY,
    learner_id BIGINT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
    activity_date DATE NOT NULL,
    minutes_spent INTEGER NOT NULL DEFAULT 0,
    actions_count INTEGER NOT NULL DEFAULT 1,
    UNIQUE(learner_id, activity_date)
);
CREATE INDEX idx_study_activity_learner_date ON study_activity(learner_id, activity_date);
