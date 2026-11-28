package com.wedinvite.rsvp;

import java.time.OffsetDateTime;
import java.util.Set;

public record RsvpResponse(Long id, String guestName, String email, String phone, boolean attending, int partySize,
        String message, Set<Long> eventsAttending, OffsetDateTime submittedAt) {
    public static RsvpResponse from(Rsvp r) { return new RsvpResponse(r.getId(), r.getGuestName(), r.getEmail(), r.getPhone(), r.isAttending(), r.getPartySize(), r.getMessage(), r.getEventIds(), r.getSubmittedAt()); }
}
