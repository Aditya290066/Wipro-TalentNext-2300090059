package com.wipro.day09.marks;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.wipro.day09.marks.client.CourseClient;
import com.wipro.day09.marks.dto.CourseDto;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class MarksServiceTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private CourseClient courseClient;

    @Test
    void returnsMarksWithEnrichedCourseDetailsViaFeign() throws Exception {
        when(courseClient.getCourseById(1L))
                .thenReturn(new CourseDto(1L, "CS301", "Spring Boot & REST APIs", 4, "Prof. Sandeep Nair"));
        when(courseClient.getCourseById(2L))
                .thenReturn(new CourseDto(2L, "CS302", "Database Systems & JPA", 4, "Prof. Priya Kulkarni"));

        mockMvc.perform(get("/api/marks/student/1/details"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].course.courseCode", is("CS301")))
                .andExpect(jsonPath("$[1].course.courseCode", is("CS302")));
    }
}
