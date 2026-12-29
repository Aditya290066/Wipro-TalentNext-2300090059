package com.wipro.day04.ex01;

import com.wipro.day04.ex01.entity.Student;
import com.wipro.day04.ex01.exception.DuplicateStudentException;
import com.wipro.day04.ex01.exception.InvalidMarksException;
import com.wipro.day04.ex01.exception.StudentNotFoundException;
import com.wipro.day04.ex01.repository.StudentRepository;
import com.wipro.day04.ex01.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

@SpringBootTest
class StudentExceptionTest {

    @Autowired
    private StudentService studentService;

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
    }

    @Test
    @DisplayName("Creates valid student successfully")
    void shouldCreateValidStudent() {
        Student saved = studentService.createStudent(
                new Student("Aarav Sharma", "aarav@wipro.edu", "Computer Science", 88));
        assertNotNull(saved.getId());
        assertEquals("Aarav Sharma", saved.getStudentName());
        assertEquals(88, saved.getMarks());
    }

    @Test
    @DisplayName("Throws StudentNotFoundException when ID does not exist")
    void shouldThrowStudentNotFoundException() {
        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(999L));
    }

    @Test
    @DisplayName("Throws DuplicateStudentException when email already exists")
    void shouldThrowDuplicateStudentExceptionForEmail() {
        studentService.createStudent(new Student("Priya", "priya@wipro.edu", "IT", 91));
        assertThrows(DuplicateStudentException.class, () ->
                studentService.createStudent(new Student("Priya Clone", "PRIYA@wipro.edu", "IT", 80)));
    }

    @Test
    @DisplayName("Throws DuplicateStudentException when ID already exists")
    void shouldThrowDuplicateStudentExceptionForId() {
        Student existing = studentService.createStudent(new Student("Rohan", "rohan@wipro.edu", "ECE", 75));
        assertThrows(DuplicateStudentException.class, () ->
                studentService.createStudent(new Student(existing.getId(), "Other", "other@wipro.edu", "ECE", 70)));
    }

    @Test
    @DisplayName("Throws InvalidMarksException when marks < 0 or > 100")
    void shouldThrowInvalidMarksException() {
        assertThrows(InvalidMarksException.class, () ->
                studentService.createStudent(new Student("Low", "low@wipro.edu", "CSE", -5)));
        assertThrows(InvalidMarksException.class, () ->
                studentService.createStudent(new Student("High", "high@wipro.edu", "CSE", 105)));
    }
}
