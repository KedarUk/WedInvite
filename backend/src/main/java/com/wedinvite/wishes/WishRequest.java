package com.wedinvite.wishes;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record WishRequest(@NotBlank @Size(max = 100) String guestName, @NotBlank @Size(max = 500) String message) {}
