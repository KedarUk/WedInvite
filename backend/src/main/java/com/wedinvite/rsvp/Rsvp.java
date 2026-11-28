package com.wedinvite.rsvp;

import jakarta.persistence.*;
import java.time.OffsetDateTime;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name = "rsvp")
public class Rsvp {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "guest_name", nullable = false, length = 100) private String guestName;
    @Column(length = 254) private String email;
    @Column(nullable = false, length = 30) private String phone;
    @Column(nullable = false) private boolean attending;
    @Column(name = "party_size", nullable = false) private int partySize;
    @Column(length = 500) private String message;
    @Column(name = "submitted_at", nullable = false) private OffsetDateTime submittedAt;
    @ElementCollection
    @CollectionTable(name = "rsvp_event", joinColumns = @JoinColumn(name = "rsvp_id"))
    @Column(name = "event_id", nullable = false)
    private Set<Long> eventIds = new LinkedHashSet<>();
    protected Rsvp() {}
    public Rsvp(String guestName, String email, String phone, boolean attending, int partySize, String message, Set<Long> eventIds) {
        this.guestName = guestName; this.email = email; this.phone = phone; this.attending = attending;
        this.partySize = partySize; this.message = message; this.eventIds = new LinkedHashSet<>(eventIds); this.submittedAt = OffsetDateTime.now();
    }
    public void updateAttendance(boolean attending, int partySize, Set<Long> eventIds) {
        this.attending = attending; this.partySize = partySize; this.eventIds = new LinkedHashSet<>(eventIds);
    }
    public Long getId() { return id; }
    public String getGuestName() { return guestName; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public boolean isAttending() { return attending; }
    public int getPartySize() { return partySize; }
    public String getMessage() { return message; }
    public OffsetDateTime getSubmittedAt() { return submittedAt; }
    public Set<Long> getEventIds() { return Set.copyOf(eventIds); }
}
