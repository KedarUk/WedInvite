package com.wedinvite.admin;

import com.wedinvite.events.WeddingEventRepository;
import com.wedinvite.rsvp.Rsvp;
import com.wedinvite.rsvp.RsvpRepository;
import com.wedinvite.rsvp.RsvpRequest;
import com.wedinvite.rsvp.RsvpResponse;
import com.wedinvite.rsvp.RsvpService;
import com.wedinvite.wishes.WeddingWishRepository;
import com.wedinvite.wishes.WishResponse;
import jakarta.validation.Valid;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController @RequestMapping("/api/v1/admin")
public class AdminController {
    private final RsvpRepository rsvps;
    private final WeddingEventRepository events;
    private final WeddingWishRepository wishes;
    private final RsvpService rsvpService;
    public AdminController(RsvpRepository rsvps, WeddingEventRepository events, WeddingWishRepository wishes, RsvpService rsvpService) {
        this.rsvps = rsvps; this.events = events; this.wishes = wishes; this.rsvpService = rsvpService;
    }
    @GetMapping("/dashboard") @Transactional(readOnly = true)
    public Dashboard dashboard() {
        List<Rsvp> accepted = rsvps.findAll().stream().filter(Rsvp::isAttending).toList();
        Map<Long, Long> byEvent = accepted.stream().flatMap(r -> r.getEventIds().stream().map(id -> Map.entry(id, (long) r.getPartySize())))
                .collect(Collectors.groupingBy(Map.Entry::getKey, Collectors.summingLong(Map.Entry::getValue)));
        List<EventAttendance> attendance = events.findAllByOrderByStartsAtAsc().stream()
                .map(e -> new EventAttendance(e.getTitle(), byEvent.getOrDefault(e.getId(), 0L))).toList();
        int guests = accepted.stream().mapToInt(Rsvp::getPartySize).sum();
        return new Dashboard(rsvps.count(), rsvps.countByAttendingTrue(), rsvps.countByAttendingFalse(), guests, attendance);
    }
    @GetMapping("/rsvps") public List<RsvpResponse> listRsvps() { return rsvpService.list(); }
    @PatchMapping("/rsvps/{id}") public RsvpResponse updateRsvp(@PathVariable Long id, @Valid @RequestBody RsvpRequest request) { return rsvpService.update(id, request); }
    @GetMapping("/wishes") public List<WishResponse> listWishes() { return wishes.findAllByOrderByCreatedAtDesc().stream().map(WishResponse::from).toList(); }
    @PatchMapping("/wishes/{id}/moderation") public WishResponse moderate(@PathVariable Long id, @Valid @RequestBody ModerationRequest request) {
        var wish = wishes.findById(id).orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.NOT_FOUND, "Wish not found"));
        wish.setApproved(request.approved()); return WishResponse.from(wish);
    }
    @GetMapping("/rsvps/export.csv") @Transactional(readOnly = true)
    public ResponseEntity<byte[]> exportCsv() {
        StringBuilder csv = new StringBuilder("guest_name,email,phone,attending,party_size,event_ids,message,submitted_at\r\n");
        for (Rsvp r : rsvps.findAll().stream().sorted(java.util.Comparator.comparing(Rsvp::getSubmittedAt)).toList()) {
            csv.append(row(r.getGuestName())).append(',').append(row(r.getEmail())).append(',').append(row(r.getPhone())).append(',')
                    .append(r.isAttending()).append(',').append(r.getPartySize()).append(',').append(row(r.getEventIds().stream().sorted().map(String::valueOf).collect(Collectors.joining(";"))))
                    .append(',').append(row(r.getMessage())).append(',').append(row(r.getSubmittedAt().toString())).append("\r\n");
        }
        return ResponseEntity.ok().contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment().filename("wedinvite-rsvps.csv").build().toString())
                .body(csv.toString().getBytes(StandardCharsets.UTF_8));
    }
    private String row(String value) {
        if (value == null) value = "";
        String normalized = value.stripLeading();
        if (!normalized.isEmpty() && "=+-@\t\r".indexOf(normalized.charAt(0)) >= 0) value = "'" + value;
        return "\"" + value.replace("\"", "\"\"") + "\"";
    }
    public record ModerationRequest(boolean approved) {}
    public record EventAttendance(String eventName, long attendees) {}
    public record Dashboard(long totalRsvps, long acceptedRsvps, long declinedRsvps, int expectedAttendees, List<EventAttendance> eventAttendance) {}
}
