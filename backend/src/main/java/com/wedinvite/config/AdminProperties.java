package com.wedinvite.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "wedinvite.admin")
public record AdminProperties(String username, String passwordHash, String jwtSecret, long tokenTtlMinutes) {}
