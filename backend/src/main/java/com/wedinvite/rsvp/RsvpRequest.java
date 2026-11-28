package com.wedinvite.rsvp;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.Set;

public record RsvpRequest(@NotBlank @Size(max = 100) String guestName,
        @Email @Size(max = 254) String email,
        @NotBlank @Pattern(regexp = "^[+0-9() .-]{7,30}$", message = "must be a valid phone number") String phone,
        @NotNull Boolean attending,
        @Min(0) @Max(10) int partySize,
        @Size(max = 500) String message,
        Set<Long> eventsAttending) {}
