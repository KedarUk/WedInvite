package com.wedinvite.config;

import java.time.OffsetDateTime;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "wedinvite.wedding")
public record WeddingProperties(String brideName, String groomName, OffsetDateTime date, String venueName,
        String venueAddress, String city, String welcomeMessage, String welcomeMessageMr, String musicUrl, String brideFamily,
        String groomFamily, String brideIntro, String groomIntro, String brideIntroMr, String groomIntroMr, String coverPhotoUrl, String bridePhotoUrl,
        String groomPhotoUrl, List<Story> story, List<String> gallery) {
    public record Story(String year, String title, String description) {}
}
