package com.wipro.day09.student;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.wipro.day09.student.client.CourseClient;
import com.wipro.day09.student.client.MarksClient;
import com.wipro.day09.student.dto.CourseDto;
import com.wipro.day09.student.dto.MarksDto;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class StudentServiceTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private CourseClient courseClient;

    @MockitoBean
    private MarksClient marksClient;

    @Test
    void returnsCombinedStudentCoursesAndMarksViaFeign() throws Exception {
        when(marksClient.getMarksByStudentId(1L)).thenReturn(List.of(
                new MarksDto(1L, 1L, 1L, 92, "A+", "FINAL"),
                new MarksDto(2L, 1L, 2L, 85, "A", "FINAL")
        ));
        when(courseClient.getCourseById(1L))
                .thenReturn(new CourseDto(1L, "CS301", "Spring Boot & REST APIs", 4, "Prof. Sandeep Nair"));
        when(courseClient.getCourseById(2L))
                .thenReturn(new CourseDto(2L, "CS302", "Database Systems & JPA", 4, "Prof. Priya Kulkarni"));

        mockMvc.perform(get("/api/students/1/details"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.student.rollNumber", is("CS2026-001")))
                .andExpect(jsonPath("$.courses", hasSize(2)))
                .andExpect(jsonPath("$.courses[0].courseCode", is("CS301")))
                .andExpect(jsonPath("$.marks", hasSize(2)))
                .andExpect(jsonPath("$.marks[0].score", is(92)));
    }
}
