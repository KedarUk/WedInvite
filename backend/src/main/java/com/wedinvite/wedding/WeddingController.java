package com.wedinvite.wedding;

import com.wedinvite.config.WeddingProperties;
import com.wedinvite.config.WeddingProperties.Story;
import java.time.OffsetDateTime;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/wedding")
public class WeddingController {
    private final WeddingProperties wedding;
    public WeddingController(WeddingProperties wedding) { this.wedding = wedding; }
    @GetMapping public WeddingResponse getWedding() {
        return new WeddingResponse(wedding.brideName(), wedding.groomName(), wedding.date(), wedding.venueName(),
                wedding.venueAddress(), wedding.city(), wedding.welcomeMessage(), wedding.welcomeMessageMr(), wedding.musicUrl(), wedding.brideFamily(),
                wedding.groomFamily(), wedding.brideIntro(), wedding.groomIntro(), wedding.brideIntroMr(), wedding.groomIntroMr(), wedding.coverPhotoUrl(),
                wedding.bridePhotoUrl(), wedding.groomPhotoUrl(), wedding.story(), wedding.gallery());
    }
    public record WeddingResponse(String brideName, String groomName, OffsetDateTime date, String venueName,
            String venueAddress, String city, String welcomeMessage, String welcomeMessageMr, String musicUrl, String brideFamily,
            String groomFamily, String brideIntro, String groomIntro, String brideIntroMr, String groomIntroMr, String coverPhotoUrl, String bridePhotoUrl,
            String groomPhotoUrl, List<Story> story, List<String> gallery) {}
}
