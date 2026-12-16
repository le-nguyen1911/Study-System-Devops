# Schema ERD — Hệ thống học tập DevOps 70 ngày

```mermaid
erDiagram
    modules ||--o{ days : "contains"
    days ||--o| labs : "has"
    days ||--o{ exercises : "has"
    days ||--o{ mindset_items : "has"
    days ||--o{ quiz_questions : "has"
    days ||--o{ flashcards : "has"
    days ||--o{ interview_questions : "has"
    days ||--o{ resources : "has"

    learners ||--o{ day_progress : "tracks"
    days ||--o{ day_progress : "tracked_in"

    learners ||--o{ exercise_progress : "submits"
    exercises ||--o{ exercise_progress : "submitted_in"

    learners ||--o{ exam_sessions : "takes"
    learners ||--o{ quiz_attempts : "attempts"
    exam_sessions ||--o{ quiz_attempts : "belongs_to"
    quiz_attempts ||--o{ quiz_attempt_answers : "contains"
    quiz_questions ||--o{ quiz_attempt_answers : "answered_in"

    learners ||--o{ flashcard_reviews : "reviews"
    flashcards ||--o{ flashcard_reviews : "reviewed_in"

    learners ||--o{ study_activity : "logs"
```
