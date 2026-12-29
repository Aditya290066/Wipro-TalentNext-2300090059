package com.wipro.day13.student;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day13.student.dto.CourseDto;
import com.wipro.day13.student.dto.MarkDto;
import com.wipro.day13.student.dto.StudentRequest;
import com.wipro.day13.student.entity.Student;
import com.wipro.day13.student.repository.StudentRepository;
import com.wipro.day13.student.service.AcademicClientService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerIntegrationTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private StudentRepository studentRepository;
    @Autowired private ObjectMapper objectMapper;

    @MockitoBean
    private AcademicClientService academicClientService;

    private Long seededId;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
        seededId = studentRepository.save(
                new Student(null, "Aarav Sharma", "aarav.sharma@wipro.edu", "Computer Science", 6)
        ).getId();
    }

    @Test
    void tc01_getAllStudentsReturns200() throws Exception {
        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].email").value("aarav.sharma@wipro.edu"));
    }

    @Test
    void tc02_registerValidStudentReturns201() throws Exception {
        StudentRequest req = new StudentRequest("Kiran Patel", "kiran.patel@wipro.edu", "Information Tech", 4);
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Kiran Patel"))
                .andExpect(jsonPath("$.email").value("kiran.patel@wipro.edu"));
    }

    @Test
    void tc03_registerBoundarySemester1And8Return201() throws Exception {
        StudentRequest sem1 = new StudentRequest("Ananya Das", "ananya.das@wipro.edu", "CS", 1);
        StudentRequest sem8 = new StudentRequest("Dev Joshi", "dev.joshi@wipro.edu", "CS", 8);

        mockMvc.perform(post("/api/students").contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sem1)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.semester").value(1));

        mockMvc.perform(post("/api/students").contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sem8)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.semester").value(8));
    }

    @Test
    void tc04_registerInvalidSemesterReturns400() throws Exception {
        StudentRequest bad = new StudentRequest("Bad Sem", "bad.sem@wipro.edu", "CS", 9);
        mockMvc.perform(post("/api/students").contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bad)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.semester").exists());
    }

    @Test
    void tc05_registerMissingNameAndBadEmailReturns400() throws Exception {
        StudentRequest bad = new StudentRequest("", "not-an-email", "CS", 4);
        mockMvc.perform(post("/api/students").contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(bad)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.name").exists())
                .andExpect(jsonPath("$.validationErrors.email").exists());
    }

    @Test
    void tc06_registerDuplicateEmailReturns409Conflict() throws Exception {
        StudentRequest dup = new StudentRequest("Duplicate User", "AARAV.SHARMA@WIPRO.EDU", "CS", 6);
        mockMvc.perform(post("/api/students").contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dup)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409))
                .andExpect(jsonPath("$.error").value("Conflict"));
    }

    @Test
    void tc07_getMissingStudentReturns404() throws Exception {
        mockMvc.perform(get("/api/students/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void tc08_getStudentDetailsAggregatesDownstreamData() throws Exception {
        when(academicClientService.fetchMarks(seededId))
                .thenReturn(List.of(new MarkDto(1L, seededId, 1L, 92, "A+", "FINAL")));
        when(academicClientService.fetchCourse(1L))
                .thenReturn(new CourseDto(1L, "CS301", "Spring Boot Microservices", 4, "Computer Science"));

        mockMvc.perform(get("/api/students/" + seededId + "/details"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.student.name").value("Aarav Sharma"))
                .andExpect(jsonPath("$.marks[0].grade").value("A+"))
                .andExpect(jsonPath("$.courses[0].code").value("CS301"))
                .andExpect(jsonPath("$.marksServiceAvailable").value(true))
                .andExpect(jsonPath("$.courseServiceAvailable").value(true));
    }
}
