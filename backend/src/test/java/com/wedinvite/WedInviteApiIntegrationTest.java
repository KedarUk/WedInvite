package com.wedinvite;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class WedInviteApiIntegrationTest {
    @Autowired MockMvc mvc;

    @Test void weddingDetailsArePublic() throws Exception {
        mvc.perform(get("/api/v1/wedding")).andExpect(status().isOk());
    }

    @Test void publicSubmissionValidatesRequiredFields() throws Exception {
        mvc.perform(post("/api/v1/rsvps").contentType(MediaType.APPLICATION_JSON)
                .content("{\"guestName\":\"\",\"phone\":\"bad\",\"attending\":true,\"partySize\":1}"))
                .andExpect(status().isBadRequest());
    }

    @Test void adminRoutesRequireAuthentication() throws Exception {
        mvc.perform(get("/api/v1/admin/dashboard")).andExpect(status().isUnauthorized());
    }
}
