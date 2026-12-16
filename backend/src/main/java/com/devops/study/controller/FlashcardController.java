package com.devops.study.controller;

import com.devops.study.service.FlashcardService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/flashcards")
public class FlashcardController {
    private final FlashcardService flashcardService;

    public FlashcardController(FlashcardService flashcardService) {
        this.flashcardService = flashcardService;
    }

    @GetMapping("/due")
    public List<Map<String, Object>> getDue(@RequestParam(required = false) Integer dayNumber) {
        return flashcardService.getDueFlashcards(dayNumber);
    }

    public record ReviewRequest(boolean remembered) {}

    @PostMapping("/{id}/review")
    public Map<String, Object> review(@PathVariable long id, @RequestBody ReviewRequest req) {
        return flashcardService.reviewFlashcard(id, req.remembered());
    }
}
