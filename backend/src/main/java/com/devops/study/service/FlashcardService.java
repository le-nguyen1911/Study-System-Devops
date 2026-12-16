package com.devops.study.service;

import com.devops.study.exception.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

@Service
public class FlashcardService {
    private static final int[] BOX_INTERVAL_DAYS = {0, 1, 3, 7, 14, 30};

    private final JdbcTemplate jdbc;
    private final StudyService studyService;

    public FlashcardService(JdbcTemplate jdbc, StudyService studyService) {
        this.jdbc = jdbc;
        this.studyService = studyService;
    }

    public List<Map<String, Object>> getDueFlashcards(Integer dayNumber) {
        if (dayNumber != null) {
            return jdbc.queryForList("""
                SELECT f.id, d.day_number AS "dayNumber", f.front_md AS "frontMd", f.back_md AS "backMd",
                       COALESCE(fr.box_number, 1) AS "boxNumber",
                       COALESCE(fr.review_count, 0) AS "reviewCount",
                       fr.next_review_at AS "nextReviewAt"
                FROM flashcards f
                JOIN days d ON d.id = f.day_id
                LEFT JOIN flashcard_reviews fr ON fr.flashcard_id = f.id AND fr.learner_id = ?
                WHERE d.day_number = ? AND (fr.next_review_at IS NULL OR fr.next_review_at <= NOW())
                ORDER BY COALESCE(fr.box_number, 1) ASC, f.order_index ASC
                """, StudyService.DEFAULT_LEARNER_ID, dayNumber);
        }
        return jdbc.queryForList("""
            SELECT f.id, d.day_number AS "dayNumber", f.front_md AS "frontMd", f.back_md AS "backMd",
                   COALESCE(fr.box_number, 1) AS "boxNumber",
                   COALESCE(fr.review_count, 0) AS "reviewCount",
                   fr.next_review_at AS "nextReviewAt"
            FROM flashcards f
            JOIN days d ON d.id = f.day_id
            LEFT JOIN flashcard_reviews fr ON fr.flashcard_id = f.id AND fr.learner_id = ?
            WHERE fr.next_review_at IS NULL OR fr.next_review_at <= NOW()
            ORDER BY COALESCE(fr.box_number, 1) ASC, d.day_number ASC, f.order_index ASC
            LIMIT 50
            """, StudyService.DEFAULT_LEARNER_ID);
    }

    @Transactional
    public Map<String, Object> reviewFlashcard(long flashcardId, boolean remembered) {
        Integer exists = jdbc.queryForObject("SELECT COUNT(*) FROM flashcards WHERE id = ?", Integer.class, flashcardId);
        if (exists == null || exists == 0) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Flashcard " + flashcardId + " not found");
        }

        List<Integer> currentBoxList = jdbc.queryForList(
                "SELECT box_number FROM flashcard_reviews WHERE learner_id = ? AND flashcard_id = ?",
                Integer.class, StudyService.DEFAULT_LEARNER_ID, flashcardId);
        int currentBox = currentBoxList.isEmpty() ? 1 : currentBoxList.get(0);
        int nextBox = nextLeitnerBox(currentBox, remembered);
        Instant nextReviewAt = Instant.now().plus(BOX_INTERVAL_DAYS[nextBox], ChronoUnit.DAYS);

        jdbc.update("""
            INSERT INTO flashcard_reviews (learner_id, flashcard_id, box_number, next_review_at, last_reviewed_at, review_count)
            VALUES (?, ?, ?, ?, NOW(), 1)
            ON CONFLICT (learner_id, flashcard_id) DO UPDATE SET
                box_number = EXCLUDED.box_number,
                next_review_at = EXCLUDED.next_review_at,
                last_reviewed_at = NOW(),
                review_count = flashcard_reviews.review_count + 1
            """, StudyService.DEFAULT_LEARNER_ID, flashcardId, nextBox, Timestamp.from(nextReviewAt));

        studyService.recordActivity(StudyService.DEFAULT_LEARNER_ID, 5);

        return Map.of(
                "flashcardId", flashcardId,
                "previousBox", currentBox,
                "newBox", nextBox,
                "nextReviewAt", nextReviewAt.toString()
        );
    }

    public static int nextLeitnerBox(int currentBox, boolean remembered) {
        if (!remembered) return 1;
        return Math.min(5, currentBox + 1);
    }
}
