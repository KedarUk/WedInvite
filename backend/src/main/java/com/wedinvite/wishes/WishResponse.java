package com.wedinvite.wishes;

import java.time.OffsetDateTime;

public record WishResponse(Long id, String guestName, String message, boolean approved, OffsetDateTime createdAt) {
    public static WishResponse from(WeddingWish w) { return new WishResponse(w.getId(), w.getGuestName(), w.getMessage(), w.isApproved(), w.getCreatedAt()); }
}
