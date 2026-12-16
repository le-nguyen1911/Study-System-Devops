package com.devops.study.controller;

import com.devops.study.service.ProgressBackupService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/progress")
public class BackupController {
    private final ProgressBackupService backupService;

    public BackupController(ProgressBackupService backupService) {
        this.backupService = backupService;
    }

    @GetMapping("/export")
    public Map<String, Object> exportProgress() {
        return backupService.exportProgress();
    }

    @PostMapping("/import")
    public Map<String, Object> importProgress(@RequestBody JsonNode data) {
        return backupService.importProgress(data);
    }
}
