package com.wedinvite.wishes;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "wedding_wish")
public class WeddingWish {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "guest_name", nullable = false, length = 100) private String guestName;
    @Column(nullable = false, length = 500) private String message;
    @Column(nullable = false) private boolean approved;
    @Column(name = "created_at", nullable = false) private OffsetDateTime createdAt;
    protected WeddingWish() {}
    public WeddingWish(String guestName, String message) { this.guestName = guestName; this.message = message; this.createdAt = OffsetDateTime.now(); this.approved = false; }
    public void setApproved(boolean approved) { this.approved = approved; }
    public Long getId() { return id; }
    public String getGuestName() { return guestName; }
    public String getMessage() { return message; }
    public boolean isApproved() { return approved; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
}
