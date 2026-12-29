package com.wipro.talentnext.day03.manytomany;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ManyToManyTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldEnrollStudentInMultipleCoursesWithoutRecursion() throws Exception {
        String c1 = mockMvc.perform(post("/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"courseCode\":\"CS101\",\"courseTitle\":\"Spring Boot\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        Long course1Id = objectMapper.readTree(c1).get("courseId").asLong();

        String c2 = mockMvc.perform(post("/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"courseCode\":\"CS102\",\"courseTitle\":\"Spring Data JPA\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        Long course2Id = objectMapper.readTree(c2).get("courseId").asLong();

        String st = mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\":\"Arjun Nair\",\"email\":\"arjun.m2m@university.edu\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        Long studentId = objectMapper.readTree(st).get("studentId").asLong();

        mockMvc.perform(post("/students/" + studentId + "/enroll/" + course1Id))
                .andExpect(status().isOk());
        mockMvc.perform(post("/students/" + studentId + "/enroll/" + course2Id))
                .andExpect(status().isOk());

        mockMvc.perform(get("/students/" + studentId + "/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));

        mockMvc.perform(get("/courses/" + course1Id + "/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].studentName").value("Arjun Nair"));
    }
}
