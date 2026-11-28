package com.wedinvite.events;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "wedding_event")
public class WeddingEvent {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 120) private String title;
    @Column(name = "starts_at", nullable = false) private OffsetDateTime startsAt;
    @Column(nullable = false, length = 200) private String venue;
    @Column(nullable = false, length = 300) private String address;
    @Column(nullable = false, length = 500) private String description;
    @Column(name = "dress_code", nullable = false, length = 120) private String dressCode;
    @Column(name = "event_type", nullable = false, length = 40) private String eventType;
    protected WeddingEvent() {}
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public OffsetDateTime getStartsAt() { return startsAt; }
    public String getVenue() { return venue; }
    public String getAddress() { return address; }
    public String getDescription() { return description; }
    public String getDressCode() { return dressCode; }
    public String getEventType() { return eventType; }
}
