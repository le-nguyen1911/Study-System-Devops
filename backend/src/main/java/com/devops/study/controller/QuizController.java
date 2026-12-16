package com.devops.study.controller;

import com.devops.study.service.QuizService;
import com.fasterxml.jackson.databind.JsonNode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class QuizController {
    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    public record StartExamRequest(
            @NotBlank String scopeType,
            @NotBlank String scopeId,
            int limit,
            int durationSeconds
    ) {}

    @PostMapping("/exams/start")
    public Map<String, Object> startExam(@RequestBody StartExamRequest req) {
        int limit = req.limit() > 0 ? req.limit() : 30;
        int duration = req.durationSeconds() > 0 ? req.durationSeconds() : 1800;
        return quizService.startExam(req.scopeType(), req.scopeId(), limit, duration);
    }

    public record SubmitQuizRequest(
            @NotBlank String scopeType,
            @NotBlank String scopeId,
            Long examSessionId,
            int durationSeconds,
            @NotEmpty Map<Long, JsonNode> answers
    ) {}

    @PostMapping("/quiz/submit")
    public Map<String, Object> submitQuiz(@RequestBody SubmitQuizRequest req) {
        return quizService.submitQuiz(req.scopeType(), req.scopeId(), req.examSessionId(),
                req.durationSeconds(), req.answers());
    }

    @GetMapping("/quiz/attempts")
    public List<Map<String, Object>> getAttempts(
            @RequestParam(required = false) String scopeType,
            @RequestParam(required = false) String scopeId) {
        return quizService.getAttempts(scopeType, scopeId);
    }
}
