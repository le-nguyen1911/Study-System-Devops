package com.devops.study.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class SearchService {
    private final JdbcTemplate jdbc;

    public SearchService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public Map<String, Object> search(String query) {
        if (query == null || query.isBlank()) {
            return Map.of("days", List.of(), "exercises", List.of(), "glossary", List.of(), "cheatsheet", List.of(), "interviews", List.of());
        }
        String q = query.trim();

        List<Map<String, Object>> days = jdbc.queryForList("""
            SELECT day_number AS "dayNumber", title, type, week,
                   ts_rank(search_vector, plainto_tsquery('simple', immutable_unaccent(?))) AS rank
            FROM days
            WHERE search_vector @@ plainto_tsquery('simple', immutable_unaccent(?))
               OR immutable_unaccent(LOWER(title)) LIKE '%' || immutable_unaccent(LOWER(?)) || '%'
            ORDER BY rank DESC, day_number ASC
            LIMIT 15
            """, q, q, q);

        List<Map<String, Object>> exercises = jdbc.queryForList("""
            SELECT e.id, d.day_number AS "dayNumber", e.level, e.title
            FROM exercises e
            JOIN days d ON d.id = e.day_id
            WHERE e.search_vector @@ plainto_tsquery('simple', immutable_unaccent(?))
               OR immutable_unaccent(LOWER(e.title)) LIKE '%' || immutable_unaccent(LOWER(?)) || '%'
            ORDER BY d.day_number ASC, e.order_index ASC
            LIMIT 20
            """, q, q);

        List<Map<String, Object>> glossary = jdbc.queryForList("""
            SELECT id, term, category, definition_md AS "definitionMd", day_number AS "dayNumber"
            FROM glossary_terms
            WHERE search_vector @@ plainto_tsquery('simple', immutable_unaccent(?))
               OR immutable_unaccent(LOWER(term)) LIKE '%' || immutable_unaccent(LOWER(?)) || '%'
            ORDER BY term ASC
            LIMIT 15
            """, q, q);

        List<Map<String, Object>> cheatsheet = jdbc.queryForList("""
            SELECT id, tool, command, description_md AS "descriptionMd", day_number AS "dayNumber"
            FROM cheatsheet_entries
            WHERE search_vector @@ plainto_tsquery('simple', immutable_unaccent(?))
               OR immutable_unaccent(LOWER(command)) LIKE '%' || immutable_unaccent(LOWER(?)) || '%'
            ORDER BY tool ASC
            LIMIT 15
            """, q, q);

        List<Map<String, Object>> interviews = jdbc.queryForList("""
            SELECT iq.id, d.day_number AS "dayNumber", iq.question_md AS "questionMd", iq.difficulty
            FROM interview_questions iq
            JOIN days d ON d.id = iq.day_id
            WHERE iq.search_vector @@ plainto_tsquery('simple', immutable_unaccent(?))
            ORDER BY d.day_number ASC
            LIMIT 15
            """, q);

        return Map.of(
                "days", days,
                "exercises", exercises,
                "glossary", glossary,
                "cheatsheet", cheatsheet,
                "interviews", interviews
        );
    }
}
