package com.devops.study.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class QuizServiceTest {
    private final ObjectMapper mapper = new ObjectMapper();
    private final QuizService quizService = new QuizService(null, mapper, null);

    @Test
    void gradesAllSixQuestionTypes() throws Exception {
        assertTrue(quizService.gradeQuestion("single",
                mapper.readTree("{\"correctIndex\": 1}"), mapper.readTree("1")));
        assertFalse(quizService.gradeQuestion("single",
                mapper.readTree("{\"correctIndex\": 1}"), mapper.readTree("0")));

        assertTrue(quizService.gradeQuestion("truefalse",
                mapper.readTree("{\"answer\": true}"), mapper.readTree("true")));
        assertFalse(quizService.gradeQuestion("truefalse",
                mapper.readTree("{\"answer\": true}"), mapper.readTree("false")));

        assertTrue(quizService.gradeQuestion("multi",
                mapper.readTree("{\"correctIndices\": [0, 2]}"), mapper.readTree("[2, 0]")));
        assertFalse(quizService.gradeQuestion("multi",
                mapper.readTree("{\"correctIndices\": [0, 2]}"), mapper.readTree("[0]")));

        assertTrue(quizService.gradeQuestion("fill",
                mapper.readTree("{\"acceptedAnswers\": [\"Docker\", \"container\"]}"), mapper.readTree("\" docker \"")));
        assertFalse(quizService.gradeQuestion("fill",
                mapper.readTree("{\"acceptedAnswers\": [\"Docker\"]}"), mapper.readTree("\"VM\"")));

        assertTrue(quizService.gradeQuestion("order",
                mapper.readTree("{\"correctOrder\": [\"Code\", \"Build\", \"Test\"]}"),
                mapper.readTree("[\"Code\", \"Build\", \"Test\"]")));
        assertFalse(quizService.gradeQuestion("order",
                mapper.readTree("{\"correctOrder\": [\"Code\", \"Build\", \"Test\"]}"),
                mapper.readTree("[\"Build\", \"Code\", \"Test\"]")));

        assertTrue(quizService.gradeQuestion("match",
                mapper.readTree("{\"pairs\": {\"Dev\": \"Speed\", \"Ops\": \"Stability\"}}"),
                mapper.readTree("{\"Dev\": \"Speed\", \"Ops\": \"Stability\"}")));
        assertFalse(quizService.gradeQuestion("match",
                mapper.readTree("{\"pairs\": {\"Dev\": \"Speed\", \"Ops\": \"Stability\"}}"),
                mapper.readTree("{\"Dev\": \"Stability\", \"Ops\": \"Speed\"}")));
    }
}
