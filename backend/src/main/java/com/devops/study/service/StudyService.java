package com.devops.study.service;

import com.devops.study.exception.ApiException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;

@Service
public class StudyService {
    public static final long DEFAULT_LEARNER_ID = 1L;

    private final JdbcTemplate jdbc;
    private final ObjectMapper objectMapper;

    public StudyService(JdbcTemplate jdbc, ObjectMapper objectMapper) {
        this.jdbc = jdbc;
        this.objectMapper = objectMapper;
    }

    public Map<String, Object> getRoadmap() {
        List<Map<String, Object>> modules = jdbc.queryForList("""
            SELECT id, code, title, description, order_index AS "orderIndex",
                   project_title AS "projectTitle", project_description AS "projectDescription"
            FROM modules ORDER BY order_index
            """);

        List<Map<String, Object>> days = jdbc.queryForList("""
            SELECT d.id, d.module_id AS "moduleId", d.day_number AS "dayNumber", d.title, d.type, d.week,
                   d.duration_minutes AS "durationMinutes",
                   COALESCE(dp.completed, FALSE) AS completed,
                   dp.completed_at AS "completedAt"
            FROM days d
            LEFT JOIN day_progress dp ON dp.day_id = d.id AND dp.learner_id = ?
            ORDER BY d.day_number
            """, DEFAULT_LEARNER_ID);

        int completedCount = (int) days.stream().filter(d -> Boolean.TRUE.equals(d.get("completed"))).count();
        int nextDayNumber = days.stream()
                .filter(d -> !Boolean.TRUE.equals(d.get("completed")))
                .map(d -> ((Number) d.get("dayNumber")).intValue())
                .findFirst()
                .orElse(days.isEmpty() ? 1 : ((Number) days.get(days.size() - 1).get("dayNumber")).intValue());

        return Map.of(
                "modules", modules,
                "days", days,
                "totalDays", days.size(),
                "completedDays", completedCount,
                "nextDayNumber", nextDayNumber
        );
    }

    public Map<String, Object> getDayDetail(int dayNumber) {
        List<Map<String, Object>> rows = jdbc.queryForList("""
            SELECT d.id, d.module_id AS "moduleId", m.code AS "moduleCode", m.title AS "moduleTitle",
                   d.day_number AS "dayNumber", d.title, d.type, d.week,
                   d.duration_minutes AS "durationMinutes",
                   d.objectives::text AS objectives, d.prerequisites::text AS prerequisites,
                   d.cost_warning_md AS "costWarningMd", d.theory_md AS "theoryMd",
                   d.walkthrough_md AS "walkthroughMd", d.summary_md AS "summaryMd",
                   d.next_day_note_md AS "nextDayNoteMd",
                   COALESCE(dp.completed, FALSE) AS completed, dp.notes_md AS "learnerNotesMd"
            FROM days d
            LEFT JOIN modules m ON m.id = d.module_id
            LEFT JOIN day_progress dp ON dp.day_id = d.id AND dp.learner_id = ?
            WHERE d.day_number = ?
            """, DEFAULT_LEARNER_ID, dayNumber);

        if (rows.isEmpty()) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Day " + dayNumber + " not found");
        }

        Map<String, Object> day = new LinkedHashMap<>(rows.get(0));
        long dayId = ((Number) day.get("id")).longValue();
        day.put("objectives", parseJson((String) day.get("objectives")));
        day.put("prerequisites", parseJson((String) day.get("prerequisites")));

        List<Map<String, Object>> labs = jdbc.queryForList("""
            SELECT id, title, objective_md AS "objectiveMd", requirements_md AS "requirementsMd",
                   verify_md AS "verifyMd", solution_md AS "solutionMd"
            FROM labs WHERE day_id = ?
            """, dayId);
        day.put("lab", labs.isEmpty() ? null : labs.get(0));

        List<Map<String, Object>> exercises = jdbc.queryForList("""
            SELECT e.id, e.order_index AS "orderIndex", e.level, e.title, e.prompt_md AS "promptMd",
                   e.criteria::text AS criteria, e.hint1, e.hint2, e.solution_md AS "solutionMd",
                   e.explanation_md AS "explanationMd", e.verify_md AS "verifyMd",
                   e.pitfalls_md AS "pitfallsMd", e.alternative_md AS "alternativeMd",
                   e.extension_md AS "extensionMd", e.is_supplement AS "isSupplement",
                   e.is_verified AS "isVerified",
                   COALESCE(ep.completed, FALSE) AS completed,
                   ep.user_answer_md AS "userAnswerMd"
            FROM exercises e
            LEFT JOIN exercise_progress ep ON ep.exercise_id = e.id AND ep.learner_id = ?
            WHERE e.day_id = ?
            ORDER BY e.order_index
            """, DEFAULT_LEARNER_ID, dayId);
        for (Map<String, Object> ex : exercises) {
            ex.put("criteria", parseJson((String) ex.get("criteria")));
        }
        day.put("exercises", exercises);

        day.put("mindsetItems", jdbc.queryForList("""
            SELECT id, order_index AS "orderIndex", category, question_md AS "questionMd",
                   reflection_md AS "reflectionMd", suggested_answer_md AS "suggestedAnswerMd"
            FROM mindset_items WHERE day_id = ? ORDER BY order_index
            """, dayId));

        List<Map<String, Object>> quizzes = jdbc.queryForList("""
            SELECT id, order_index AS "orderIndex", type, level, question_md AS "questionMd",
                   payload::text AS payload, explanation_md AS "explanationMd"
            FROM quiz_questions WHERE day_id = ? ORDER BY order_index
            """, dayId);
        for (Map<String, Object> q : quizzes) {
            q.put("payload", parseJson((String) q.get("payload")));
        }
        day.put("quizQuestions", quizzes);

        List<Map<String, Object>> flashcards = jdbc.queryForList("""
            SELECT id, order_index AS "orderIndex", front_md AS "frontMd", back_md AS "backMd", tags::text AS tags
            FROM flashcards WHERE day_id = ? ORDER BY order_index
            """, dayId);
        for (Map<String, Object> fc : flashcards) {
            fc.put("tags", parseJson((String) fc.get("tags")));
        }
        day.put("flashcards", flashcards);

        List<Map<String, Object>> interviews = jdbc.queryForList("""
            SELECT id, order_index AS "orderIndex", question_md AS "questionMd", answer_md AS "answerMd",
                   difficulty, tags::text AS tags
            FROM interview_questions WHERE day_id = ? ORDER BY order_index
            """, dayId);
        for (Map<String, Object> iq : interviews) {
            iq.put("tags", parseJson((String) iq.get("tags")));
        }
        day.put("interviewQuestions", interviews);

        day.put("resources", jdbc.queryForList("""
            SELECT id, order_index AS "orderIndex", title, source_path AS "sourcePath",
                   resource_type AS "resourceType", note
            FROM resources WHERE day_id = ? ORDER BY order_index
            """, dayId));

        return day;
    }

    @Transactional
    public Map<String, Object> setDayCompleted(int dayNumber, boolean completed, String notesMd) {
        Long dayId = jdbc.query("SELECT id FROM days WHERE day_number = ?",
                rs -> rs.next() ? rs.getLong("id") : null, dayNumber);
        if (dayId == null) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Day " + dayNumber + " not found");
        }
        jdbc.update("""
            INSERT INTO day_progress (learner_id, day_id, completed, completed_at, notes_md)
            VALUES (?, ?, ?, CASE WHEN ? THEN NOW() ELSE NULL END, ?)
            ON CONFLICT (learner_id, day_id) DO UPDATE SET
                completed = EXCLUDED.completed,
                completed_at = CASE WHEN EXCLUDED.completed THEN COALESCE(day_progress.completed_at, NOW()) ELSE NULL END,
                notes_md = COALESCE(EXCLUDED.notes_md, day_progress.notes_md)
            """, DEFAULT_LEARNER_ID, dayId, completed, completed, notesMd);
        recordActivity(DEFAULT_LEARNER_ID, 30);
        return Map.of("dayNumber", dayNumber, "completed", completed);
    }

    @Transactional
    public Map<String, Object> saveExerciseProgress(long exerciseId, boolean completed, String userAnswerMd) {
        Integer exists = jdbc.queryForObject("SELECT COUNT(*) FROM exercises WHERE id = ?", Integer.class, exerciseId);
        if (exists == null || exists == 0) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Exercise " + exerciseId + " not found");
        }
        jdbc.update("""
            INSERT INTO exercise_progress (learner_id, exercise_id, completed, user_answer_md, updated_at)
            VALUES (?, ?, ?, ?, NOW())
            ON CONFLICT (learner_id, exercise_id) DO UPDATE SET
                completed = EXCLUDED.completed,
                user_answer_md = COALESCE(EXCLUDED.user_answer_md, exercise_progress.user_answer_md),
                updated_at = NOW()
            """, DEFAULT_LEARNER_ID, exerciseId, completed, userAnswerMd);
        recordActivity(DEFAULT_LEARNER_ID, 15);
        return Map.of("exerciseId", exerciseId, "completed", completed);
    }

    public void recordActivity(long learnerId, int minutes) {
        jdbc.update("""
            INSERT INTO study_activity (learner_id, activity_date, minutes_spent, actions_count)
            VALUES (?, CURRENT_DATE, ?, 1)
            ON CONFLICT (learner_id, activity_date) DO UPDATE SET
                minutes_spent = study_activity.minutes_spent + EXCLUDED.minutes_spent,
                actions_count = study_activity.actions_count + 1
            """, learnerId, minutes);
    }

    public int calculateStreak(long learnerId) {
        List<java.sql.Date> dates = jdbc.queryForList("""
            SELECT activity_date FROM study_activity
            WHERE learner_id = ?
            ORDER BY activity_date DESC
            """, java.sql.Date.class, learnerId);
        if (dates.isEmpty()) return 0;

        LocalDate today = LocalDate.now();
        LocalDate expected = dates.get(0).toLocalDate();
        if (expected.isBefore(today.minusDays(1))) {
            return 0;
        }
        int streak = 0;
        for (java.sql.Date d : dates) {
            LocalDate ld = d.toLocalDate();
            if (ld.equals(expected)) {
                streak++;
                expected = expected.minusDays(1);
            } else if (ld.isBefore(expected)) {
                break;
            }
        }
        return streak;
    }

    public Map<String, Object> getDashboard() {
        Integer totalDays = jdbc.queryForObject("SELECT COUNT(*) FROM days", Integer.class);
        Integer completedDays = jdbc.queryForObject(
                "SELECT COUNT(*) FROM day_progress WHERE learner_id = ? AND completed = TRUE",
                Integer.class, DEFAULT_LEARNER_ID);
        Integer totalExercises = jdbc.queryForObject("SELECT COUNT(*) FROM exercises", Integer.class);
        Integer completedExercises = jdbc.queryForObject(
                "SELECT COUNT(*) FROM exercise_progress WHERE learner_id = ? AND completed = TRUE",
                Integer.class, DEFAULT_LEARNER_ID);

        List<Map<String, Object>> recentScores = jdbc.queryForList("""
            SELECT scope_type AS "scopeType", scope_id AS "scopeId",
                   score_percent AS "scorePercent", correct_count AS "correctCount",
                   total_questions AS "totalQuestions", submitted_at AS "submittedAt"
            FROM quiz_attempts
            WHERE learner_id = ?
            ORDER BY submitted_at DESC
            LIMIT 20
            """, DEFAULT_LEARNER_ID);

        List<Map<String, Object>> weakTopics = jdbc.queryForList("""
            SELECT d.day_number AS "dayNumber", d.title,
                   ROUND(AVG(qa.score_percent), 1) AS "avgScore"
            FROM quiz_attempts qa
            JOIN days d ON qa.scope_type = 'day' AND qa.scope_id = d.day_number::text
            WHERE qa.learner_id = ?
            GROUP BY d.day_number, d.title
            HAVING AVG(qa.score_percent) < 70
            ORDER BY AVG(qa.score_percent) ASC
            LIMIT 10
            """, DEFAULT_LEARNER_ID);

        return Map.of(
                "totalDays", totalDays != null ? totalDays : 0,
                "completedDays", completedDays != null ? completedDays : 0,
                "totalExercises", totalExercises != null ? totalExercises : 0,
                "completedExercises", completedExercises != null ? completedExercises : 0,
                "streak", calculateStreak(DEFAULT_LEARNER_ID),
                "recentScores", recentScores,
                "weakTopics", weakTopics
        );
    }

    public List<Map<String, Object>> getCheatsheet(String tool) {
        if (tool != null && !tool.isBlank()) {
            return jdbc.queryForList("""
                SELECT id, tool, command, description_md AS "descriptionMd",
                       example_md AS "exampleMd", day_number AS "dayNumber"
                FROM cheatsheet_entries WHERE LOWER(tool) = LOWER(?) ORDER BY id
                """, tool);
        }
        return jdbc.queryForList("""
            SELECT id, tool, command, description_md AS "descriptionMd",
                   example_md AS "exampleMd", day_number AS "dayNumber"
            FROM cheatsheet_entries ORDER BY tool, id
            """);
    }

    public List<Map<String, Object>> getGlossary(String category) {
        if (category != null && !category.isBlank()) {
            return jdbc.queryForList("""
                SELECT id, term, category, definition_md AS "definitionMd", day_number AS "dayNumber"
                FROM glossary_terms WHERE LOWER(category) = LOWER(?) ORDER BY term
                """, category);
        }
        return jdbc.queryForList("""
            SELECT id, term, category, definition_md AS "definitionMd", day_number AS "dayNumber"
            FROM glossary_terms ORDER BY term
            """);
    }

    public List<Map<String, Object>> getInterviews(Integer dayNumber) {
        if (dayNumber != null) {
            return jdbc.queryForList("""
                SELECT iq.id, d.day_number AS "dayNumber", d.title AS "dayTitle",
                       iq.question_md AS "questionMd", iq.answer_md AS "answerMd",
                       iq.difficulty, iq.tags::text AS tags
                FROM interview_questions iq
                JOIN days d ON d.id = iq.day_id
                WHERE d.day_number = ?
                ORDER BY iq.order_index
                """, dayNumber);
        }
        return jdbc.queryForList("""
            SELECT iq.id, d.day_number AS "dayNumber", d.title AS "dayTitle",
                   iq.question_md AS "questionMd", iq.answer_md AS "answerMd",
                   iq.difficulty, iq.tags::text AS tags
            FROM interview_questions iq
            JOIN days d ON d.id = iq.day_id
            ORDER BY d.day_number, iq.order_index
            """);
    }

    private JsonNode parseJson(String raw) {
        if (raw == null || raw.isBlank()) return objectMapper.createArrayNode();
        try {
            return objectMapper.readTree(raw);
        } catch (Exception e) {
            return objectMapper.createObjectNode();
        }
    }
}
