package com.wedinvite.events;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WeddingEventRepository extends JpaRepository<WeddingEvent, Long> {
    List<WeddingEvent> findAllByOrderByStartsAtAsc();
}
