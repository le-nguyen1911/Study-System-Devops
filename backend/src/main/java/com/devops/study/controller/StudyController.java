package com.devops.study.controller;

import com.devops.study.service.ContentSeeder;
import com.devops.study.service.StudyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class StudyController {
    private final StudyService studyService;
    private final ContentSeeder contentSeeder;

    public StudyController(StudyService studyService, ContentSeeder contentSeeder) {
        this.studyService = studyService;
        this.contentSeeder = contentSeeder;
    }

    @GetMapping("/roadmap")
    public Map<String, Object> getRoadmap() {
        return studyService.getRoadmap();
    }

    @GetMapping("/days/{dayNumber}")
    public Map<String, Object> getDay(@PathVariable int dayNumber) {
        return studyService.getDayDetail(dayNumber);
    }

    public record DayCompleteRequest(boolean completed, String notesMd) {}

    @PostMapping("/days/{dayNumber}/complete")
    public Map<String, Object> completeDay(@PathVariable int dayNumber, @RequestBody DayCompleteRequest req) {
        return studyService.setDayCompleted(dayNumber, req.completed(), req.notesMd());
    }

    public record ExerciseProgressRequest(boolean completed, String userAnswerMd) {}

    @PostMapping("/exercises/{id}/progress")
    public Map<String, Object> saveExercise(@PathVariable long id, @RequestBody ExerciseProgressRequest req) {
        return studyService.saveExerciseProgress(id, req.completed(), req.userAnswerMd());
    }

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {
        return studyService.getDashboard();
    }

    @GetMapping("/cheatsheet")
    public List<Map<String, Object>> getCheatsheet(@RequestParam(required = false) String tool) {
        return studyService.getCheatsheet(tool);
    }

    @GetMapping("/glossary")
    public List<Map<String, Object>> getGlossary(@RequestParam(required = false) String category) {
        return studyService.getGlossary(category);
    }

    @GetMapping("/interviews")
    public List<Map<String, Object>> getInterviews(@RequestParam(required = false) Integer dayNumber) {
        return studyService.getInterviews(dayNumber);
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        var roadmap = studyService.getRoadmap();
        return Map.of(
                "status", "UP",
                "totalDays", roadmap.getOrDefault("totalDays", 0)
        );
    }

    @PostMapping("/admin/reseed")
    public Map<String, String> reseed() {
        contentSeeder.seedAll();
        return Map.of("status", "ok");
    }
}
