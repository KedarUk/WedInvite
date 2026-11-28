package com.wedinvite.security;

import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

/** Per-process baseline for local/single-instance use; production should also limit at a shared gateway. */
@Component
public class PublicSubmissionRateLimiter {
    private static final int LIMIT = 5;
    private static final long WINDOW_MS = Duration.ofMinutes(1).toMillis();
    private final ConcurrentHashMap<String, Window> windows = new ConcurrentHashMap<>();
    public void check(String address) {
        long now = System.currentTimeMillis();
        if (windows.size() > 1000) windows.entrySet().removeIf(entry -> now - entry.getValue().startedAt() >= WINDOW_MS);
        Window updated = windows.compute(address, (key, old) -> old == null || now - old.startedAt() >= WINDOW_MS ? new Window(now, 1) : new Window(old.startedAt(), old.count() + 1));
        if (updated.count() > LIMIT) throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Please wait before sending another submission");
    }
    private record Window(long startedAt, int count) {}
}
