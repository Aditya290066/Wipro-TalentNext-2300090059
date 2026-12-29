package com.wipro.day05.ex04;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day05.ex04.controller.StudentController;
import com.wipro.day05.ex04.entity.Student;
import com.wipro.day05.ex04.exception.DuplicateStudentException;
import com.wipro.day05.ex04.exception.StudentNotFoundException;
import com.wipro.day05.ex04.service.StudentService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(StudentController.class)
class StudentControllerMockMvcTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    @Test
    @DisplayName("GET /students returns 200 OK and JSON array")
    void shouldGetAllStudents() throws Exception {
        List<Student> students = List.of(
                new Student(1L, "Aarav Sharma", "aarav@wipro.edu", "CSE", 88),
                new Student(2L, "Priya Patel", "priya@wipro.edu", "IT", 92)
        );
        when(studentService.getAllStudents()).thenReturn(students);

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].studentName").value("Aarav Sharma"))
                .andExpect(jsonPath("$[1].department").value("IT"))
                .andExpect(jsonPath("$[1].marks").value(92));
    }

    @Test
    @DisplayName("GET /students/{id} returns 200 OK when student exists")
    void shouldGetStudentById() throws Exception {
        Student student = new Student(1L, "Aarav Sharma", "aarav@wipro.edu", "CSE", 88);
        when(studentService.getStudentById(1L)).thenReturn(student);

        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.email").value("aarav@wipro.edu"))
                .andExpect(jsonPath("$.marks").value(88));
    }

    @Test
    @DisplayName("GET /students/{id} returns 404 Not Found when student is missing")
    void shouldReturn404WhenStudentNotFound() throws Exception {
        when(studentService.getStudentById(999L)).thenThrow(new StudentNotFoundException(999L));

        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Student not found with id: 999"));
    }

    @Test
    @DisplayName("POST /students returns 201 Created for valid payload")
    void shouldCreateStudent() throws Exception {
        Student request = new Student("Rohan Verma", "rohan@wipro.edu", "ECE", 84);
        Student created = new Student(3L, "Rohan Verma", "rohan@wipro.edu", "ECE", 84);
        when(studentService.createStudent(any(Student.class))).thenReturn(created);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(3))
                .andExpect(jsonPath("$.studentName").value("Rohan Verma"))
                .andExpect(jsonPath("$.email").value("rohan@wipro.edu"));
    }

    @Test
    @DisplayName("POST /students returns 400 Bad Request for invalid payload")
    void shouldReturn400ForInvalidStudent() throws Exception {
        Student invalid = new Student("", "bad-email", "CSE", 150);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.validationErrors.studentName").exists())
                .andExpect(jsonPath("$.validationErrors.email").exists())
                .andExpect(jsonPath("$.validationErrors.marks").exists());
    }

    @Test
    @DisplayName("POST /students returns 409 Conflict for duplicate email")
    void shouldReturn409ForDuplicateEmail() throws Exception {
        Student request = new Student("Aarav Clone", "aarav@wipro.edu", "CSE", 80);
        when(studentService.createStudent(any(Student.class)))
                .thenThrow(new DuplicateStudentException("Student already exists with email: aarav@wipro.edu"));

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    @DisplayName("PUT /students/{id} returns 200 OK with updated student")
    void shouldUpdateStudent() throws Exception {
        Student update = new Student("Aarav K. Sharma", "aarav@wipro.edu", "AI & DS", 95);
        Student saved = new Student(1L, "Aarav K. Sharma", "aarav@wipro.edu", "AI & DS", 95);
        when(studentService.updateStudent(eq(1L), any(Student.class))).thenReturn(saved);

        mockMvc.perform(put("/students/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Aarav K. Sharma"))
                .andExpect(jsonPath("$.department").value("AI & DS"))
                .andExpect(jsonPath("$.marks").value(95));
    }

    @Test
    @DisplayName("DELETE /students/{id} returns 204 No Content")
    void shouldDeleteStudent() throws Exception {
        doNothing().when(studentService).deleteStudent(1L);

        mockMvc.perform(delete("/students/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    @DisplayName("DELETE /students/{id} returns 404 when deleting missing student")
    void shouldReturn404WhenDeletingMissingStudent() throws Exception {
        doThrow(new StudentNotFoundException(777L)).when(studentService).deleteStudent(777L);

        mockMvc.perform(delete("/students/777"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }
}
