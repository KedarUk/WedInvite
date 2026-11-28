package com.wedinvite.rsvp;

import com.wedinvite.security.PublicSubmissionRateLimiter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController @RequestMapping("/api/v1/rsvps")
public class RsvpController {
    private final RsvpService service;
    private final PublicSubmissionRateLimiter limiter;
    public RsvpController(RsvpService service, PublicSubmissionRateLimiter limiter) { this.service = service; this.limiter = limiter; }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public RsvpResponse submit(@Valid @RequestBody RsvpRequest request, HttpServletRequest http) { limiter.check(http.getRemoteAddr()); return service.create(request); }
}
