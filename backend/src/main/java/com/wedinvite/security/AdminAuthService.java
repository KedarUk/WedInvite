package com.wedinvite.security;

import com.wedinvite.config.AdminProperties;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AdminAuthService {
    private final AdminProperties properties;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    public AdminAuthService(AdminProperties properties, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.properties = properties; this.passwordEncoder = passwordEncoder; this.jwtService = jwtService;
    }
    public String login(String username, String password) {
        String hash = properties.passwordHash();
        if (hash == null || hash.isBlank() || !properties.username().equals(username) || !passwordEncoder.matches(password, hash)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password");
        }
        return jwtService.issue(username);
    }
}
