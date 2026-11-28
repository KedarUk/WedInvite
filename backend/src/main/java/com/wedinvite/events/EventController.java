package com.wedinvite.events;

import java.time.OffsetDateTime;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/events")
public class EventController {
    private final WeddingEventRepository repository;
    public EventController(WeddingEventRepository repository) { this.repository = repository; }
    @GetMapping public List<EventResponse> list() { return repository.findAllByOrderByStartsAtAsc().stream().map(EventResponse::from).toList(); }
    public record EventResponse(Long id, String title, OffsetDateTime startsAt, String venue, String address,
            String description, String dressCode, String eventType) {
        static EventResponse from(WeddingEvent e) { return new EventResponse(e.getId(), e.getTitle(), e.getStartsAt(), e.getVenue(), e.getAddress(), e.getDescription(), e.getDressCode(), e.getEventType()); }
    }
}
