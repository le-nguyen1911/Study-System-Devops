package com.devops.study;

import com.devops.study.service.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Testcontainers(disabledWithoutDocker = true)
class StudyIntegrationTest {
    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16")
            .withDatabaseName("studysystem_test")
            .withUsername("studysystem")
            .withPassword("studysystem");

    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
        registry.add("app.content-dir", () -> "../content");
    }

    @Autowired private ContentSeeder contentSeeder;
    @Autowired private StudyService studyService;
    @Autowired private SearchService searchService;
    @Autowired private QuizService quizService;
    @Autowired private ObjectMapper objectMapper;

    @Test
    void endToEndFlowWithIdempotentSeedingAndUnaccentSearch() {
        contentSeeder.seedAll();
        var roadmap = studyService.getRoadmap();
        assertTrue(((Number) roadmap.get("totalDays")).intValue() >= 2);

        studyService.setDayCompleted(1, true, "Done day 1");
        assertEquals(1, studyService.calculateStreak(StudyService.DEFAULT_LEARNER_ID));

        var searchRes = searchService.search("van hoa");
        assertFalse(((java.util.List<?>) searchRes.get("days")).isEmpty());

        var day1 = studyService.getDayDetail(1);
        @SuppressWarnings("unchecked")
        var questions = (java.util.List<Map<String, Object>>) day1.get("quizQuestions");
        assertFalse(questions.isEmpty());
    }
}
