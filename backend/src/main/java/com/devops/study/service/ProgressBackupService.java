package com.devops.study.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.List;
import java.util.Map;

@Service
public class ProgressBackupService {
    private final JdbcTemplate jdbc;

    public ProgressBackupService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public Map<String, Object> exportProgress() {
        long lid = StudyService.DEFAULT_LEARNER_ID;
        List<Map<String, Object>> dayProgress = jdbc.queryForList("""
            SELECT d.day_number AS "dayNumber", dp.completed, dp.completed_at AS "completedAt", dp.notes_md AS "notesMd"
            FROM day_progress dp JOIN days d ON d.id = dp.day_id WHERE dp.learner_id = ?
            """, lid);

        List<Map<String, Object>> exerciseProgress = jdbc.queryForList("""
            SELECT d.day_number AS "dayNumber", e.order_index AS "orderIndex", ep.completed, ep.user_answer_md AS "userAnswerMd"
            FROM exercise_progress ep
            JOIN exercises e ON e.id = ep.exercise_id
            JOIN days d ON d.id = e.day_id
            WHERE ep.learner_id = ?
            """, lid);

        List<Map<String, Object>> flashcardReviews = jdbc.queryForList("""
            SELECT d.day_number AS "dayNumber", f.order_index AS "orderIndex",
                   fr.box_number AS "boxNumber", fr.next_review_at AS "nextReviewAt", fr.review_count AS "reviewCount"
            FROM flashcard_reviews fr
            JOIN flashcards f ON f.id = fr.flashcard_id
            JOIN days d ON d.id = f.day_id
            WHERE fr.learner_id = ?
            """, lid);

        List<Map<String, Object>> activity = jdbc.queryForList("""
            SELECT activity_date AS "activityDate", minutes_spent AS "minutesSpent", actions_count AS "actionsCount"
            FROM study_activity WHERE learner_id = ?
            """, lid);

        return Map.of(
                "exportedAt", Instant.now().toString(),
                "dayProgress", dayProgress,
                "exerciseProgress", exerciseProgress,
                "flashcardReviews", flashcardReviews,
                "studyActivity", activity
        );
    }

    @Transactional
    public Map<String, Object> importProgress(JsonNode data) {
        long lid = StudyService.DEFAULT_LEARNER_ID;
        int importedDays = 0;
        int importedExercises = 0;

        for (JsonNode dp : data.path("dayProgress")) {
            int dayNumber = dp.path("dayNumber").asInt();
            List<Long> ids = jdbc.queryForList("SELECT id FROM days WHERE day_number = ?", Long.class, dayNumber);
            if (!ids.isEmpty()) {
                boolean completed = dp.path("completed").asBoolean(false);
                jdbc.update("""
                    INSERT INTO day_progress (learner_id, day_id, completed, completed_at, notes_md)
                    VALUES (?, ?, ?, CASE WHEN ? THEN NOW() ELSE NULL END, ?)
                    ON CONFLICT (learner_id, day_id) DO UPDATE SET
                        completed = EXCLUDED.completed,
                        notes_md = EXCLUDED.notes_md
                    """, lid, ids.get(0), completed, completed, dp.path("notesMd").asText(null));
                importedDays++;
            }
        }

        for (JsonNode ep : data.path("exerciseProgress")) {
            int dayNumber = ep.path("dayNumber").asInt();
            int orderIndex = ep.path("orderIndex").asInt();
            List<Long> ids = jdbc.queryForList("""
                SELECT e.id FROM exercises e JOIN days d ON d.id = e.day_id
                WHERE d.day_number = ? AND e.order_index = ?
                """, Long.class, dayNumber, orderIndex);
            if (!ids.isEmpty()) {
                jdbc.update("""
                    INSERT INTO exercise_progress (learner_id, exercise_id, completed, user_answer_md, updated_at)
                    VALUES (?, ?, ?, ?, NOW())
                    ON CONFLICT (learner_id, exercise_id) DO UPDATE SET
                        completed = EXCLUDED.completed,
                        user_answer_md = EXCLUDED.user_answer_md,
                        updated_at = NOW()
                    """, lid, ids.get(0), ep.path("completed").asBoolean(false), ep.path("userAnswerMd").asText(null));
                importedExercises++;
            }
        }

        for (JsonNode sa : data.path("studyActivity")) {
            String dateStr = sa.path("activityDate").asText();
            if (!dateStr.isBlank()) {
                jdbc.update("""
                    INSERT INTO study_activity (learner_id, activity_date, minutes_spent, actions_count)
                    VALUES (?, ?::date, ?, ?)
                    ON CONFLICT (learner_id, activity_date) DO UPDATE SET
                        minutes_spent = GREATEST(study_activity.minutes_spent, EXCLUDED.minutes_spent),
                        actions_count = GREATEST(study_activity.actions_count, EXCLUDED.actions_count)
                    """, lid, dateStr, sa.path("minutesSpent").asInt(0), sa.path("actionsCount").asInt(1));
            }
        }

        return Map.of("importedDays", importedDays, "importedExercises", importedExercises);
    }
}
