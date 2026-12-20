package com.devops.study.service;

import com.devops.study.config.AppProperties;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Stream;

@Service
public class ContentSeeder implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(ContentSeeder.class);

    private final JdbcTemplate jdbc;
    private final ObjectMapper objectMapper;
    private final AppProperties appProperties;

    public ContentSeeder(JdbcTemplate jdbc, ObjectMapper objectMapper, AppProperties appProperties) {
        this.jdbc = jdbc;
        this.objectMapper = objectMapper;
        this.appProperties = appProperties;
    }

    @Override
    public void run(ApplicationArguments args) {
        try {
            seedAll();
        } catch (Exception e) {
            log.error("Initial content seeding failed; backend will remain up so you can fix JSON and call /api/admin/reseed. Cause: {}", e.getMessage(), e);
        }
    }

    @Transactional
    public void seedAll() {
        Path root = resolveContentDir();
        if (root == null) {
            log.warn("Content directory does not exist (configured: {}). Days will not be seeded.", appProperties.contentDir());
            return;
        }
        try {
            seedModules(root.resolve("modules.json"));
            seedGlossary(root.resolve("glossary.json"));
            seedCheatsheet(root.resolve("cheatsheet.json"));
            seedDays(root.resolve("days"));
            log.info("Idempotent content seeding completed from {}", root);
        } catch (IOException e) {
            throw new RuntimeException("Failed to seed content from " + root, e);
        }
    }

    private Path resolveContentDir() {
        List<String> candidates = new java.util.ArrayList<>();
        if (appProperties.contentDir() != null && !appProperties.contentDir().isBlank()) {
            candidates.add(appProperties.contentDir());
        }
        candidates.addAll(List.of("/app/content", "./content", "../content"));
        for (String c : candidates) {
            Path p = Path.of(c).toAbsolutePath().normalize();
            if (Files.exists(p.resolve("days"))) {
                return p;
            }
        }
        return null;
    }

    private void seedModules(Path file) throws IOException {
        if (!Files.exists(file)) return;
        JsonNode root = objectMapper.readTree(file.toFile());
        for (JsonNode m : root) {
            jdbc.update("""
                INSERT INTO modules (code, title, description, order_index, project_title, project_description)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT (code) DO UPDATE SET
                    title = EXCLUDED.title,
                    description = EXCLUDED.description,
                    order_index = EXCLUDED.order_index,
                    project_title = EXCLUDED.project_title,
                    project_description = EXCLUDED.project_description
                """,
                m.path("code").asText(),
                m.path("title").asText(),
                m.path("description").asText(""),
                m.path("orderIndex").asInt(),
                m.path("projectTitle").asText(null),
                m.path("projectDescription").asText(null)
            );
        }
    }

    private void seedGlossary(Path file) throws IOException {
        if (!Files.exists(file)) return;
        JsonNode root = objectMapper.readTree(file.toFile());
        for (JsonNode g : root) {
            Integer dayNum = g.hasNonNull("dayNumber") ? g.get("dayNumber").asInt() : null;
            jdbc.update("""
                INSERT INTO glossary_terms (term, category, definition_md, day_number)
                VALUES (?, ?, ?, ?)
                ON CONFLICT (term) DO UPDATE SET
                    category = EXCLUDED.category,
                    definition_md = EXCLUDED.definition_md,
                    day_number = EXCLUDED.day_number
                """,
                g.path("term").asText(),
                g.path("category").asText("General"),
                g.path("definitionMd").asText(),
                dayNum
            );
        }
    }

    private void seedCheatsheet(Path file) throws IOException {
        if (!Files.exists(file)) return;
        JsonNode root = objectMapper.readTree(file.toFile());
        for (JsonNode c : root) {
            Integer dayNum = c.hasNonNull("dayNumber") ? c.get("dayNumber").asInt() : null;
            jdbc.update("""
                INSERT INTO cheatsheet_entries (tool, command, description_md, example_md, day_number)
                VALUES (?, ?, ?, ?, ?)
                ON CONFLICT (tool, command) DO UPDATE SET
                    description_md = EXCLUDED.description_md,
                    example_md = EXCLUDED.example_md,
                    day_number = EXCLUDED.day_number
                """,
                c.path("tool").asText(),
                c.path("command").asText(),
                c.path("descriptionMd").asText(),
                c.path("exampleMd").asText(""),
                dayNum
            );
        }
    }

    private void seedDays(Path daysDir) throws IOException {
        if (!Files.exists(daysDir)) return;
        List<Path> files;
        try (Stream<Path> s = Files.list(daysDir)) {
            files = s.filter(p -> p.getFileName().toString().endsWith(".json"))
                     .sorted(Comparator.comparing(p -> p.getFileName().toString()))
                     .toList();
        }
        for (Path f : files) {
            String fileName = f.getFileName().toString();
            try {
                JsonNode d = objectMapper.readTree(f.toFile());
                int dayNumber = d.path("dayNumber").asInt();
                String moduleCode = d.path("moduleCode").asText(null);
                Long moduleId = null;
                if (moduleCode != null && !moduleCode.isBlank()) {
                    List<Long> ids = jdbc.queryForList("SELECT id FROM modules WHERE code = ?", Long.class, moduleCode);
                    if (!ids.isEmpty()) moduleId = ids.get(0);
                }
                String theoryMd = d.path("theoryMd").asText("");
                Path theoryFile = daysDir.resolve(String.format("day-%02d-theory.md", dayNumber));
                if (Files.exists(theoryFile)) {
                    theoryMd = Files.readString(theoryFile);
                }
                Long dayId = jdbc.queryForObject("""
                    INSERT INTO days (module_id, day_number, title, type, week, duration_minutes, objectives, prerequisites, cost_warning_md, theory_md, walkthrough_md, summary_md, next_day_note_md)
                    VALUES (?, ?, ?, ?, ?, ?, ?::jsonb, ?::jsonb, ?, ?, ?, ?, ?)
                    ON CONFLICT (day_number) DO UPDATE SET
                        module_id = EXCLUDED.module_id,
                        title = EXCLUDED.title,
                        type = EXCLUDED.type,
                        week = EXCLUDED.week,
                        duration_minutes = EXCLUDED.duration_minutes,
                        objectives = EXCLUDED.objectives,
                        prerequisites = EXCLUDED.prerequisites,
                        cost_warning_md = EXCLUDED.cost_warning_md,
                        theory_md = EXCLUDED.theory_md,
                        walkthrough_md = EXCLUDED.walkthrough_md,
                        summary_md = EXCLUDED.summary_md,
                        next_day_note_md = EXCLUDED.next_day_note_md
                    RETURNING id
                    """,
                    Long.class,
                    moduleId,
                    dayNumber,
                    d.path("title").asText(),
                    d.path("type").asText("learn"),
                    d.path("week").asInt(1),
                    d.path("durationMinutes").asInt(270),
                    objectMapper.writeValueAsString(d.path("objectives")),
                    objectMapper.writeValueAsString(d.path("prerequisites")),
                    d.hasNonNull("costWarningMd") ? d.get("costWarningMd").asText() : null,
                    theoryMd,
                    d.path("walkthroughMd").asText(""),
                    d.path("summaryMd").asText(""),
                    d.path("nextDayNoteMd").asText("")
                );

                seedLab(dayId, d.path("lab"));
                seedExercises(fileName, dayId, d.path("exercises"));
                seedMindset(dayId, d.path("mindsetItems"));
                seedQuiz(fileName, dayId, d.path("quizQuestions"));
                seedFlashcards(dayId, d.path("flashcards"));
                seedInterviews(dayId, d.path("interviewQuestions"));
                seedResources(dayId, d.path("resources"));
            } catch (Exception e) {
                String msg = String.format("Failed seeding file '%s': %s", fileName, e.getMessage());
                log.error(msg, e);
                throw new RuntimeException(msg, e);
            }
        }
    }

    private void seedLab(Long dayId, JsonNode lab) {
        if (lab.isMissingNode() || lab.isNull()) {
            jdbc.update("DELETE FROM labs WHERE day_id = ?", dayId);
            return;
        }
        jdbc.update("""
            INSERT INTO labs (day_id, title, objective_md, requirements_md, verify_md, solution_md)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT (day_id) DO UPDATE SET
                title = EXCLUDED.title,
                objective_md = EXCLUDED.objective_md,
                requirements_md = EXCLUDED.requirements_md,
                verify_md = EXCLUDED.verify_md,
                solution_md = EXCLUDED.solution_md
            """,
            dayId,
            lab.path("title").asText(""),
            lab.path("objectiveMd").asText(""),
            lab.path("requirementsMd").asText(""),
            lab.path("verifyMd").asText(""),
            lab.path("solutionMd").asText("")
        );
    }

    private void seedExercises(String fileName, Long dayId, JsonNode arr) throws IOException {
        if (!arr.isArray()) return;
        int idx = 1;
        for (JsonNode ex : arr) {
            int currentIdx = idx++;
            String level = ex.path("level").asText("basic");
            String title = ex.path("title").asText();
            try {
                jdbc.update("""
                    INSERT INTO exercises (day_id, order_index, level, title, prompt_md, criteria, hint1, hint2, solution_md, explanation_md, verify_md, pitfalls_md, alternative_md, extension_md, is_supplement, is_verified)
                    VALUES (?, ?, ?, ?, ?, ?::jsonb, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    ON CONFLICT (day_id, order_index) DO UPDATE SET
                        level = EXCLUDED.level,
                        title = EXCLUDED.title,
                        prompt_md = EXCLUDED.prompt_md,
                        criteria = EXCLUDED.criteria,
                        hint1 = EXCLUDED.hint1,
                        hint2 = EXCLUDED.hint2,
                        solution_md = EXCLUDED.solution_md,
                        explanation_md = EXCLUDED.explanation_md,
                        verify_md = EXCLUDED.verify_md,
                        pitfalls_md = EXCLUDED.pitfalls_md,
                        alternative_md = EXCLUDED.alternative_md,
                        extension_md = EXCLUDED.extension_md,
                        is_supplement = EXCLUDED.is_supplement,
                        is_verified = EXCLUDED.is_verified
                    """,
                    dayId, currentIdx,
                    level,
                    title,
                    ex.path("promptMd").asText(),
                    objectMapper.writeValueAsString(ex.path("criteria")),
                    ex.path("hint1").asText(""),
                    ex.path("hint2").asText(""),
                    ex.path("solutionMd").asText(),
                    ex.path("explanationMd").asText(""),
                    ex.path("verifyMd").asText(""),
                    ex.path("pitfallsMd").asText(""),
                    ex.path("alternativeMd").asText(""),
                    ex.path("extensionMd").asText(""),
                    ex.path("isSupplement").asBoolean(false),
                    ex.path("isVerified").asBoolean(false)
                );
            } catch (Exception e) {
                throw new RuntimeException(String.format("Exercise #%d ('%s', level='%s') in %s failed: %s", currentIdx, title, level, fileName, e.getMessage()), e);
            }
        }
        jdbc.update("DELETE FROM exercises WHERE day_id = ? AND order_index >= ?", dayId, idx);
    }

    private void seedMindset(Long dayId, JsonNode arr) {
        if (!arr.isArray()) return;
        int idx = 1;
        for (JsonNode m : arr) {
            jdbc.update("""
                INSERT INTO mindset_items (day_id, order_index, category, question_md, reflection_md, suggested_answer_md)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT (day_id, order_index) DO UPDATE SET
                    category = EXCLUDED.category,
                    question_md = EXCLUDED.question_md,
                    reflection_md = EXCLUDED.reflection_md,
                    suggested_answer_md = EXCLUDED.suggested_answer_md
                """,
                dayId, idx++,
                m.path("category").asText("DevOps Mindset"),
                m.path("questionMd").asText(),
                m.path("reflectionMd").asText(""),
                m.path("suggestedAnswerMd").asText("")
            );
        }
        jdbc.update("DELETE FROM mindset_items WHERE day_id = ? AND order_index >= ?", dayId, idx);
    }

    private void seedQuiz(String fileName, Long dayId, JsonNode arr) throws IOException {
        if (!arr.isArray()) return;
        int idx = 1;
        for (JsonNode q : arr) {
            int currentIdx = idx++;
            String type = q.path("type").asText("single");
            String level = q.path("level").asText("remember");
            try {
                jdbc.update("""
                    INSERT INTO quiz_questions (day_id, order_index, type, level, question_md, payload, explanation_md)
                    VALUES (?, ?, ?, ?, ?, ?::jsonb, ?)
                    ON CONFLICT (day_id, order_index) DO UPDATE SET
                        type = EXCLUDED.type,
                        level = EXCLUDED.level,
                        question_md = EXCLUDED.question_md,
                        payload = EXCLUDED.payload,
                        explanation_md = EXCLUDED.explanation_md
                    """,
                    dayId, currentIdx,
                    type,
                    level,
                    q.path("questionMd").asText(),
                    objectMapper.writeValueAsString(q.path("payload")),
                    q.path("explanationMd").asText("")
                );
            } catch (Exception e) {
                throw new RuntimeException(String.format("Quiz #%d (type='%s', level='%s') in %s failed: %s", currentIdx, type, level, fileName, e.getMessage()), e);
            }
        }
        jdbc.update("DELETE FROM quiz_questions WHERE day_id = ? AND order_index >= ?", dayId, idx);
    }

    private void seedFlashcards(Long dayId, JsonNode arr) throws IOException {
        if (!arr.isArray()) return;
        int idx = 1;
        for (JsonNode fc : arr) {
            jdbc.update("""
                INSERT INTO flashcards (day_id, order_index, front_md, back_md, tags)
                VALUES (?, ?, ?, ?, ?::jsonb)
                ON CONFLICT (day_id, order_index) DO UPDATE SET
                    front_md = EXCLUDED.front_md,
                    back_md = EXCLUDED.back_md,
                    tags = EXCLUDED.tags
                """,
                dayId, idx++,
                fc.path("frontMd").asText(),
                fc.path("backMd").asText(),
                objectMapper.writeValueAsString(fc.path("tags"))
            );
        }
        jdbc.update("DELETE FROM flashcards WHERE day_id = ? AND order_index >= ?", dayId, idx);
    }

    private void seedInterviews(Long dayId, JsonNode arr) throws IOException {
        if (!arr.isArray()) return;
        int idx = 1;
        for (JsonNode iq : arr) {
            jdbc.update("""
                INSERT INTO interview_questions (day_id, order_index, question_md, answer_md, difficulty, tags)
                VALUES (?, ?, ?, ?, ?, ?::jsonb)
                ON CONFLICT (day_id, order_index) DO UPDATE SET
                    question_md = EXCLUDED.question_md,
                    answer_md = EXCLUDED.answer_md,
                    difficulty = EXCLUDED.difficulty,
                    tags = EXCLUDED.tags
                """,
                dayId, idx++,
                iq.path("questionMd").asText(),
                iq.path("answerMd").asText(),
                iq.path("difficulty").asText("medium"),
                objectMapper.writeValueAsString(iq.path("tags"))
            );
        }
        jdbc.update("DELETE FROM interview_questions WHERE day_id = ? AND order_index >= ?", dayId, idx);
    }

    private void seedResources(Long dayId, JsonNode arr) {
        if (!arr.isArray()) return;
        int idx = 1;
        for (JsonNode r : arr) {
            jdbc.update("""
                INSERT INTO resources (day_id, order_index, title, source_path, resource_type, note)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT (day_id, order_index) DO UPDATE SET
                    title = EXCLUDED.title,
                    source_path = EXCLUDED.source_path,
                    resource_type = EXCLUDED.resource_type,
                    note = EXCLUDED.note
                """,
                dayId, idx++,
                r.path("title").asText(),
                r.path("sourcePath").asText(),
                r.path("resourceType").asText("handout"),
                r.path("note").asText(null)
            );
        }
        jdbc.update("DELETE FROM resources WHERE day_id = ? AND order_index >= ?", dayId, idx);
    }
}
