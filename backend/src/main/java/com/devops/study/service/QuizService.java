package com.devops.study.service;

import com.devops.study.exception.ApiException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.*;

@Service
public class QuizService {
    private final JdbcTemplate jdbc;
    private final ObjectMapper objectMapper;
    private final StudyService studyService;

    public QuizService(JdbcTemplate jdbc, ObjectMapper objectMapper, StudyService studyService) {
        this.jdbc = jdbc;
        this.objectMapper = objectMapper;
        this.studyService = studyService;
    }

    @Transactional
    public Map<String, Object> startExam(String scopeType, String scopeId, int limit, int durationSeconds) {
        String sql;
        List<Map<String, Object>> questions;
        if ("module".equals(scopeType)) {
            sql = """
                SELECT qq.id, qq.type, qq.level, qq.question_md AS "questionMd", qq.payload::text AS payload
                FROM quiz_questions qq
                JOIN days d ON d.id = qq.day_id
                JOIN modules m ON m.id = d.module_id
                WHERE m.code = ?
                ORDER BY RANDOM()
                LIMIT ?
                """;
            questions = jdbc.queryForList(sql, scopeId, limit);
        } else {
            sql = """
                SELECT qq.id, qq.type, qq.level, qq.question_md AS "questionMd", qq.payload::text AS payload
                FROM quiz_questions qq
                ORDER BY RANDOM()
                LIMIT ?
                """;
            questions = jdbc.queryForList(sql, limit);
        }

        if (questions.isEmpty()) {
            throw new ApiException(HttpStatus.NOT_FOUND, "No quiz questions found for " + scopeType + ":" + scopeId);
        }

        List<Long> qIds = new ArrayList<>();
        for (Map<String, Object> q : questions) {
            qIds.add(((Number) q.get("id")).longValue());
            q.put("payload", sanitizePayloadForClient((String) q.get("type"), (String) q.get("payload")));
        }

        Instant now = Instant.now();
        Instant expires = now.plusSeconds(durationSeconds);
        String qIdsJson;
        try {
            qIdsJson = objectMapper.writeValueAsString(qIds);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }

        Long sessionId = jdbc.queryForObject("""
            INSERT INTO exam_sessions (learner_id, scope_type, scope_id, duration_limit_seconds, started_at, expires_at, status, question_ids)
            VALUES (?, ?, ?, ?, ?, ?, 'in_progress', ?::jsonb)
            RETURNING id
            """,
            Long.class,
            StudyService.DEFAULT_LEARNER_ID, scopeType, scopeId, durationSeconds,
            Timestamp.from(now), Timestamp.from(expires), qIdsJson
        );

        return Map.of(
                "examSessionId", sessionId,
                "scopeType", scopeType,
                "scopeId", scopeId,
                "durationLimitSeconds", durationSeconds,
                "startedAt", now.toString(),
                "expiresAt", expires.toString(),
                "questions", questions
        );
    }

    @Transactional
    public Map<String, Object> submitQuiz(String scopeType, String scopeId, Long examSessionId,
                                          int durationSeconds, Map<Long, JsonNode> answers) {
        if (examSessionId != null) {
            List<Map<String, Object>> sessions = jdbc.queryForList(
                    "SELECT status, expires_at AS \"expiresAt\" FROM exam_sessions WHERE id = ? AND learner_id = ?",
                    examSessionId, StudyService.DEFAULT_LEARNER_ID);
            if (sessions.isEmpty()) {
                throw new ApiException(HttpStatus.NOT_FOUND, "Exam session not found");
            }
            Map<String, Object> session = sessions.get(0);
            if (!"in_progress".equals(session.get("status"))) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Exam session already closed");
            }
            Timestamp expiresAt = (Timestamp) session.get("expiresAt");
            // Allow 10s network grace period
            if (Instant.now().isAfter(expiresAt.toInstant().plusSeconds(10))) {
                jdbc.update("UPDATE exam_sessions SET status = 'expired' WHERE id = ?", examSessionId);
                throw new ApiException(HttpStatus.BAD_REQUEST, "Exam time expired");
            }
            jdbc.update("UPDATE exam_sessions SET status = 'submitted', submitted_at = NOW() WHERE id = ?", examSessionId);
        }

        if (answers == null || answers.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Answers cannot be empty");
        }

        int total = answers.size();
        int correct = 0;
        List<Map<String, Object>> results = new ArrayList<>();

        Long attemptId = jdbc.queryForObject("""
            INSERT INTO quiz_attempts (learner_id, scope_type, scope_id, exam_session_id, total_questions, correct_count, score_percent, duration_seconds)
            VALUES (?, ?, ?, ?, ?, 0, 0, ?)
            RETURNING id
            """,
            Long.class,
            StudyService.DEFAULT_LEARNER_ID, scopeType, scopeId, examSessionId, total, durationSeconds
        );

        for (Map.Entry<Long, JsonNode> entry : answers.entrySet()) {
            Long qId = entry.getKey();
            JsonNode userAnswer = entry.getValue();

            List<Map<String, Object>> qRows = jdbc.queryForList("""
                SELECT type, payload::text AS payload, explanation_md AS "explanationMd"
                FROM quiz_questions WHERE id = ?
                """, qId);
            if (qRows.isEmpty()) {
                throw new ApiException(HttpStatus.NOT_FOUND, "Question " + qId + " not found");
            }
            Map<String, Object> qRow = qRows.get(0);
            String type = (String) qRow.get("type");
            JsonNode payload = readTree((String) qRow.get("payload"));
            boolean isCorrect = gradeQuestion(type, payload, userAnswer);
            if (isCorrect) correct++;

            String userAnsJson = writeJson(userAnswer);
            jdbc.update("""
                INSERT INTO quiz_attempt_answers (attempt_id, question_id, user_answer, is_correct)
                VALUES (?, ?, ?::jsonb, ?)
                """, attemptId, qId, userAnsJson, isCorrect);

            results.add(Map.of(
                    "questionId", qId,
                    "isCorrect", isCorrect,
                    "explanationMd", qRow.get("explanationMd"),
                    "payload", payload
            ));
        }

        BigDecimal scorePercent = total == 0 ? BigDecimal.ZERO :
                BigDecimal.valueOf(correct * 100.0 / total).setScale(2, RoundingMode.HALF_UP);

        jdbc.update("UPDATE quiz_attempts SET correct_count = ?, score_percent = ? WHERE id = ?",
                correct, scorePercent, attemptId);
        studyService.recordActivity(StudyService.DEFAULT_LEARNER_ID, 15);

        return Map.of(
                "attemptId", attemptId,
                "totalQuestions", total,
                "correctCount", correct,
                "scorePercent", scorePercent,
                "results", results
        );
    }

    public List<Map<String, Object>> getAttempts(String scopeType, String scopeId) {
        if (scopeType != null && scopeId != null) {
            return jdbc.queryForList("""
                SELECT id, scope_type AS "scopeType", scope_id AS "scopeId",
                       total_questions AS "totalQuestions", correct_count AS "correctCount",
                       score_percent AS "scorePercent", duration_seconds AS "durationSeconds",
                       submitted_at AS "submittedAt"
                FROM quiz_attempts
                WHERE learner_id = ? AND scope_type = ? AND scope_id = ?
                ORDER BY submitted_at DESC
                """, StudyService.DEFAULT_LEARNER_ID, scopeType, scopeId);
        }
        return jdbc.queryForList("""
            SELECT id, scope_type AS "scopeType", scope_id AS "scopeId",
                   total_questions AS "totalQuestions", correct_count AS "correctCount",
                   score_percent AS "scorePercent", duration_seconds AS "durationSeconds",
                   submitted_at AS "submittedAt"
            FROM quiz_attempts
            WHERE learner_id = ?
            ORDER BY submitted_at DESC
            LIMIT 50
            """, StudyService.DEFAULT_LEARNER_ID);
    }

    public boolean gradeQuestion(String type, JsonNode payload, JsonNode userAnswer) {
        if (userAnswer == null || userAnswer.isNull()) return false;
        return switch (type) {
            case "single" -> payload.path("correctIndex").asInt(-1) == userAnswer.asInt(-2);
            case "truefalse" -> payload.path("answer").asBoolean() == userAnswer.asBoolean();
            case "multi" -> {
                Set<Integer> expected = new HashSet<>();
                payload.path("correctIndices").forEach(n -> expected.add(n.asInt()));
                Set<Integer> actual = new HashSet<>();
                if (userAnswer.isArray()) {
                    userAnswer.forEach(n -> actual.add(n.asInt()));
                }
                yield !expected.isEmpty() && expected.equals(actual);
            }
            case "fill" -> {
                String ans = userAnswer.asText("").trim().toLowerCase();
                boolean matched = false;
                for (JsonNode accepted : payload.path("acceptedAnswers")) {
                    if (accepted.asText("").trim().toLowerCase().equals(ans)) {
                        matched = true;
                        break;
                    }
                }
                yield matched;
            }
            case "order" -> {
                List<String> expected = new ArrayList<>();
                payload.path("correctOrder").forEach(n -> expected.add(n.asText()));
                List<String> actual = new ArrayList<>();
                if (userAnswer.isArray()) {
                    userAnswer.forEach(n -> actual.add(n.asText()));
                }
                yield !expected.isEmpty() && expected.equals(actual);
            }
            case "match" -> {
                JsonNode expectedPairs = payload.path("pairs");
                if (!userAnswer.isObject() || !expectedPairs.isObject()) yield false;
                boolean allMatch = expectedPairs.size() > 0;
                var fields = expectedPairs.fields();
                while (fields.hasNext()) {
                    var entry = fields.next();
                    if (!entry.getValue().asText().equals(userAnswer.path(entry.getKey()).asText())) {
                        allMatch = false;
                        break;
                    }
                }
                yield allMatch;
            }
            default -> false;
        };
    }

    private JsonNode sanitizePayloadForClient(String type, String raw) {
        JsonNode node = readTree(raw);
        if (node instanceof ObjectNode obj) {
            ObjectNode copy = obj.deepCopy();
            copy.remove("correctIndex");
            copy.remove("correctIndices");
            copy.remove("answer");
            copy.remove("acceptedAnswers");
            copy.remove("correctOrder");
            return copy;
        }
        return node;
    }

    private JsonNode readTree(String raw) {
        try {
            return objectMapper.readTree(raw);
        } catch (Exception e) {
            return objectMapper.createObjectNode();
        }
    }

    private String writeJson(JsonNode node) {
        try {
            return objectMapper.writeValueAsString(node);
        } catch (Exception e) {
            return "null";
        }
    }
}
