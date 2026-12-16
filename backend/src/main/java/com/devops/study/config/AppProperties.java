package com.devops.study.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@ConfigurationProperties(prefix = "app")
public record AppProperties(
        String contentDir,
        Cors cors
) {
    public record Cors(List<String> allowedOrigins) {}
}
