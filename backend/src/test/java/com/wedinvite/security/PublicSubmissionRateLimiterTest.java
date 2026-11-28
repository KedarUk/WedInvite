package com.wedinvite.security;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

class PublicSubmissionRateLimiterTest {
    @Test void limitsOneAddressAfterFiveSubmissions() {
        PublicSubmissionRateLimiter limiter = new PublicSubmissionRateLimiter();
        for (int i = 0; i < 5; i++) assertDoesNotThrow(() -> limiter.check("192.0.2.10"));
        ResponseStatusException error = assertThrows(ResponseStatusException.class, () -> limiter.check("192.0.2.10"));
        assertEquals(429, error.getStatusCode().value());
        assertDoesNotThrow(() -> limiter.check("192.0.2.11"));
    }
}
