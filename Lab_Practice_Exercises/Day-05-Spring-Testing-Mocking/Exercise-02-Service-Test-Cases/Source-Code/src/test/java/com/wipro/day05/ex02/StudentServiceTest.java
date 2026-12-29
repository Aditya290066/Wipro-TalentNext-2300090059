package com.wipro.day05.ex02;

import com.wipro.day05.ex02.entity.Student;
import com.wipro.day05.ex02.exception.DuplicateStudentException;
import com.wipro.day05.ex02.exception.StudentNotFoundException;
import com.wipro.day05.ex02.repository.StudentRepository;
import com.wipro.day05.ex02.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
class StudentServiceTest {

    @Autowired
    private StudentService studentService;

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
    }

    @Test
    @DisplayName("Create student persists record in H2 and assigns ID")
    void shouldCreateStudent() {
        Student input = new Student("Aarav Sharma", "aarav@wipro.edu", "Computer Science", 89);

        Student saved = studentService.createStudent(input);

        assertNotNull(saved.getId());
        assertEquals("Aarav Sharma", saved.getStudentName());
        assertEquals("aarav@wipro.edu", saved.getEmail());
        assertEquals("Computer Science", saved.getDepartment());
        assertEquals(89, saved.getMarks());
        assertEquals(1, studentRepository.count());
    }

    @Test
    @DisplayName("Retrieve student by ID returns matching student")
    void shouldRetrieveStudentById() {
        Student saved = studentService.createStudent(
                new Student("Priya Patel", "priya@wipro.edu", "IT", 93));

        Student found = studentService.getStudentById(saved.getId());

        assertNotNull(found);
        assertEquals(saved.getId(), found.getId());
        assertEquals("Priya Patel", found.getStudentName());
        assertEquals(93, found.getMarks());
    }

    @Test
    @DisplayName("Retrieve all students returns complete list")
    void shouldRetrieveAllStudents() {
        studentService.createStudent(new Student("Aarav", "aarav@wipro.edu", "CSE", 85));
        studentService.createStudent(new Student("Sneha", "sneha@wipro.edu", "ECE", 92));

        List<Student> students = studentService.getAllStudents();

        assertEquals(2, students.size());
    }

    @Test
    @DisplayName("Retrieve non-existent student throws StudentNotFoundException")
    void shouldThrowWhenStudentNotFound() {
        StudentNotFoundException ex = assertThrows(
                StudentNotFoundException.class,
                () -> studentService.getStudentById(999L));

        assertTrue(ex.getMessage().contains("999"));
    }

    @Test
    @DisplayName("Creating student with duplicate email throws DuplicateStudentException")
    void shouldThrowForDuplicateEmail() {
        studentService.createStudent(new Student("Rohan", "rohan@wipro.edu", "MECH", 74));

        assertThrows(
                DuplicateStudentException.class,
                () -> studentService.createStudent(new Student("Rohan 2", "ROHAN@wipro.edu", "CSE", 80)));
    }

    @Test
    @DisplayName("Update student modifies fields and persists changes")
    void shouldUpdateStudent() {
        Student saved = studentService.createStudent(new Student("Vikram", "vikram@wipro.edu", "ECE", 70));

        Student updated = studentService.updateStudent(
                saved.getId(),
                new Student("Vikram Nair", "vikram@wipro.edu", "AI & DS", 91));

        assertEquals("Vikram Nair", updated.getStudentName());
        assertEquals("AI & DS", updated.getDepartment());
        assertEquals(91, updated.getMarks());
    }

    @Test
    @DisplayName("Delete existing student removes record from H2")
    void shouldDeleteStudent() {
        Student saved = studentService.createStudent(new Student("Kavya", "kavya@wipro.edu", "CSE", 88));

        studentService.deleteStudent(saved.getId());

        assertFalse(studentRepository.existsById(saved.getId()));
        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(saved.getId()));
    }

    @Test
    @DisplayName("Delete non-existent student throws StudentNotFoundException")
    void shouldThrowWhenDeletingMissingStudent() {
        assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(404L));
    }
}
