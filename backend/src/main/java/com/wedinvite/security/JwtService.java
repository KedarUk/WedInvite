package com.wedinvite.security;

import com.wedinvite.config.AdminProperties;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import java.time.Instant;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.stereotype.Service;

@Service
public class JwtService {
    private final AdminProperties properties;
    public JwtService(AdminProperties properties) { this.properties = properties; }
    private SecretKey key() {
        if (properties.jwtSecret() == null || properties.jwtSecret().isBlank()) throw new IllegalStateException("ADMIN_JWT_SECRET must be configured before admin login is enabled");
        try {
            SecretKey key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(properties.jwtSecret()));
            if (key.getEncoded().length < 32) throw new IllegalStateException("ADMIN_JWT_SECRET must decode to at least 32 bytes");
            return key;
        } catch (IllegalArgumentException ex) { throw new IllegalStateException("ADMIN_JWT_SECRET must be valid Base64 containing at least 32 random bytes", ex); }
    }
    public String issue(String subject) {
        Instant now = Instant.now();
        return Jwts.builder().subject(subject).issuedAt(Date.from(now)).expiration(Date.from(now.plusSeconds(properties.tokenTtlMinutes() * 60))).signWith(key()).compact();
    }
    public String subject(String token) { Claims claims = Jwts.parser().verifyWith(key()).build().parseSignedClaims(token).getPayload(); return claims.getSubject(); }
}
