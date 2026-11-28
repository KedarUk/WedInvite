package com.wedinvite.admin;

import com.wedinvite.security.AdminAuthService;
import com.wedinvite.security.PublicSubmissionRateLimiter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController @RequestMapping("/api/v1/admin/auth")
public class AdminAuthController {
    private final AdminAuthService auth;
    private final PublicSubmissionRateLimiter limiter;
    public AdminAuthController(AdminAuthService auth, PublicSubmissionRateLimiter limiter) { this.auth = auth; this.limiter = limiter; }
    @PostMapping("/login") public TokenResponse login(@Valid @RequestBody LoginRequest request, HttpServletRequest http) {
        limiter.check("admin:" + http.getRemoteAddr());
        return new TokenResponse(auth.login(request.username(), request.password()));
    }
    public record LoginRequest(@NotBlank @Size(max=100) String username, @NotBlank @Size(max=200) String password) {}
    public record TokenResponse(String token) {}
}
