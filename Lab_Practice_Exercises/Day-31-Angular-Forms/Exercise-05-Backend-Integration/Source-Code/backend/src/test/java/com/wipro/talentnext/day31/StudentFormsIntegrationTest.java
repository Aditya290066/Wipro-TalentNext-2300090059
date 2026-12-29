package com.wipro.talentnext.day31;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.talentnext.day31.entity.Student;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentFormsIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldReturnSeededStudents() throws Exception {
        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(5))));
    }

    @Test
    void shouldAcceptTemplateDrivenAndReactiveRegistrations() throws Exception {
        Student td = new Student("Neha Kapoor", "neha.d31@campus.edu", "9845012345", "Computer Science", 86.5, "template-driven");
        MvcResult r1 = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(td)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.formType").value("template-driven"))
                .andReturn();
        Long id1 = objectMapper.readTree(r1.getResponse().getContentAsString()).get("id").asLong();

        Student rx = new Student("Arjun Desai", "arjun.d31@campus.edu", "9845098765", "Data Science", 92.0, "reactive");
        MvcResult r2 = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(rx)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.formType").value("reactive"))
                .andReturn();
        Long id2 = objectMapper.readTree(r2.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(delete("/api/students/{id}", id1)).andExpect(status().isNoContent());
        mockMvc.perform(delete("/api/students/{id}", id2)).andExpect(status().isNoContent());
    }

    @Test
    void shouldReturnFieldErrorsForInvalidSubmission() throws Exception {
        Student invalid = new Student("A", "bad", "123", "", 150.0, "reactive");
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.name").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.phone").exists())
                .andExpect(jsonPath("$.fieldErrors.department").exists())
                .andExpect(jsonPath("$.fieldErrors.marks").exists());
    }

    @Test
    void shouldAllowAngularOriginCorsPreflight() throws Exception {
        mockMvc.perform(options("/api/students")
                        .header("Origin", "http://localhost:4200")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:4200"));
    }
}
