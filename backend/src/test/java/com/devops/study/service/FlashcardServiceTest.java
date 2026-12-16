package com.devops.study.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class FlashcardServiceTest {
    @Test
    void leitnerBoxProgression() {
        assertEquals(2, FlashcardService.nextLeitnerBox(1, true));
        assertEquals(5, FlashcardService.nextLeitnerBox(4, true));
        assertEquals(5, FlashcardService.nextLeitnerBox(5, true));
        assertEquals(1, FlashcardService.nextLeitnerBox(4, false));
    }
}
