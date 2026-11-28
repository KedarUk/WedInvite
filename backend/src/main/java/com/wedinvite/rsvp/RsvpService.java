package com.wedinvite.rsvp;

import com.wedinvite.events.WeddingEventRepository;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class RsvpService {
    private final RsvpRepository rsvps;
    private final WeddingEventRepository events;
    public RsvpService(RsvpRepository rsvps, WeddingEventRepository events) { this.rsvps = rsvps; this.events = events; }

    @Transactional public RsvpResponse create(RsvpRequest request) {
        Set<Long> ids = request.eventsAttending() == null ? Set.of() : request.eventsAttending();
        validateAttendance(request.attending(), request.partySize(), ids); validateEvents(ids);
        Rsvp rsvp = new Rsvp(request.guestName().trim(), normalize(request.email()), request.phone().trim(), request.attending(), request.partySize(), normalize(request.message()), ids);
        return RsvpResponse.from(rsvps.save(rsvp));
    }
    @Transactional(readOnly = true) public List<RsvpResponse> list() {
        return rsvps.findAll().stream().sorted(Comparator.comparing(Rsvp::getSubmittedAt).reversed()).map(RsvpResponse::from).toList();
    }
    @Transactional public RsvpResponse update(Long id, RsvpRequest request) {
        Rsvp rsvp = rsvps.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "RSVP not found"));
        Set<Long> ids = request.eventsAttending() == null ? Set.of() : request.eventsAttending();
        validateAttendance(request.attending(), request.partySize(), ids); validateEvents(ids);
        rsvp.updateAttendance(request.attending(), request.partySize(), ids);
        return RsvpResponse.from(rsvp);
    }
    private void validateAttendance(boolean attending, int partySize, Set<Long> ids) {
        if ((attending && (partySize < 1 || partySize > 10)) || (!attending && partySize != 0)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Accepted RSVPs need 1–10 guests; declined RSVPs must have 0 guests");
        }
        if (!attending && !ids.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A declined RSVP cannot select events");
    }
    private void validateEvents(Set<Long> ids) {
        if (!ids.isEmpty() && events.findAllById(ids).stream().map(e -> e.getId()).collect(Collectors.toSet()).size() != ids.size()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "One or more selected events do not exist");
        }
    }
    private String normalize(String value) { return value == null || value.isBlank() ? null : value.trim(); }
}
