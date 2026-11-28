package com.wedinvite.rsvp;

import org.springframework.data.jpa.repository.JpaRepository;

public interface RsvpRepository extends JpaRepository<Rsvp, Long> {
    long countByAttendingTrue();
    long countByAttendingFalse();
}
