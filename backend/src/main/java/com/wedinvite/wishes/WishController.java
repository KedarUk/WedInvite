package com.wedinvite.wishes;

import com.wedinvite.security.PublicSubmissionRateLimiter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController @RequestMapping("/api/v1/wishes")
public class WishController {
    private final WeddingWishRepository wishes;
    private final PublicSubmissionRateLimiter limiter;
    public WishController(WeddingWishRepository wishes, PublicSubmissionRateLimiter limiter) { this.wishes = wishes; this.limiter = limiter; }
    @GetMapping("/approved") public List<WishResponse> approved() { return wishes.findAllByApprovedTrueOrderByCreatedAtDesc().stream().map(WishResponse::from).toList(); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public WishResponse submit(@Valid @RequestBody WishRequest request, HttpServletRequest http) {
        limiter.check(http.getRemoteAddr());
        WeddingWish wish = wishes.save(new WeddingWish(request.guestName().trim(), request.message().trim()));
        return WishResponse.from(wish);
    }
}
