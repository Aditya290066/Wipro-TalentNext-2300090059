package com.wipro.day13.course;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day13.course.dto.CourseRequest;
import com.wipro.day13.course.entity.Course;
import com.wipro.day13.course.repository.CourseRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class CourseControllerIntegrationTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private CourseRepository courseRepository;
    @Autowired private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        courseRepository.deleteAll();
        courseRepository.save(new Course(null, "CS301", "Spring Boot Microservices", 4, "Computer Science"));
    }

    @Test
    void getAllCoursesReturnsSeededCourse() throws Exception {
        mockMvc.perform(get("/api/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].code").value("CS301"));
    }

    @Test
    void createCourseWithInvalidCreditsReturns400() throws Exception {
        CourseRequest bad = new CourseRequest("CS999", "Bad Credits", 9, "CS");
        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bad)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.credits").exists());
    }

    @Test
    void createDuplicateCourseReturns409() throws Exception {
        CourseRequest dup = new CourseRequest("CS301", "Duplicate", 3, "CS");
        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dup)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    void getMissingCourseReturns404() throws Exception {
        mockMvc.perform(get("/api/courses/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }
}
