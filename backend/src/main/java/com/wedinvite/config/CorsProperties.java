package com.wedinvite.config;

import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "wedinvite.cors")
public record CorsProperties(List<String> allowedOrigins) {}
