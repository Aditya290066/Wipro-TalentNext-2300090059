package com.wipro.day05.ex03;

import com.wipro.day05.ex03.entity.Student;
import com.wipro.day05.ex03.exception.DuplicateStudentException;
import com.wipro.day05.ex03.exception.StudentNotFoundException;
import com.wipro.day05.ex03.repository.StudentRepository;
import com.wipro.day05.ex03.service.StudentService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceMockitoTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    @Test
    @DisplayName("getAllStudents returns mocked list and calls findAll once")
    void shouldReturnAllStudents() {
        List<Student> mockStudents = List.of(
                new Student(1L, "Aarav", "aarav@wipro.edu", "CSE", 88),
                new Student(2L, "Priya", "priya@wipro.edu", "IT", 92)
        );
        when(studentRepository.findAll()).thenReturn(mockStudents);

        List<Student> result = studentService.getAllStudents();

        assertEquals(2, result.size());
        assertEquals("Aarav", result.get(0).getStudentName());
        verify(studentRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("getStudentById returns student when repository finds record")
    void shouldReturnStudentWhenFound() {
        Student aarav = new Student(1L, "Aarav", "aarav@wipro.edu", "CSE", 88);
        when(studentRepository.findById(1L)).thenReturn(Optional.of(aarav));

        Student result = studentService.getStudentById(1L);

        assertNotNull(result);
        assertEquals("aarav@wipro.edu", result.getEmail());
        verify(studentRepository, times(1)).findById(1L);
    }

    @Test
    @DisplayName("getStudentById throws StudentNotFoundException when repository returns empty")
    void shouldThrowWhenStudentMissing() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(99L));
        verify(studentRepository, times(1)).findById(99L);
    }

    @Test
    @DisplayName("createStudent saves new student when email is unique")
    void shouldCreateStudentSuccessfully() {
        Student input = new Student("Rohan", "rohan@wipro.edu", "ECE", 81);
        Student saved = new Student(10L, "Rohan", "rohan@wipro.edu", "ECE", 81);

        when(studentRepository.existsByEmailIgnoreCase("rohan@wipro.edu")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenReturn(saved);

        Student result = studentService.createStudent(input);

        assertEquals(10L, result.getId());
        ArgumentCaptor<Student> captor = ArgumentCaptor.forClass(Student.class);
        verify(studentRepository, times(1)).save(captor.capture());
        assertEquals("rohan@wipro.edu", captor.getValue().getEmail());
    }

    @Test
    @DisplayName("createStudent throws DuplicateStudentException and never calls save()")
    void shouldNotSaveWhenEmailExists() {
        Student duplicate = new Student("Rohan", "rohan@wipro.edu", "ECE", 81);
        when(studentRepository.existsByEmailIgnoreCase("rohan@wipro.edu")).thenReturn(true);

        assertThrows(DuplicateStudentException.class, () -> studentService.createStudent(duplicate));
        verify(studentRepository, never()).save(any(Student.class));
    }

    @Test
    @DisplayName("createStudent throws IllegalArgumentException for invalid marks without hitting DB")
    void shouldRejectInvalidMarksWithoutRepositoryCall() {
        Student badMarks = new Student("Invalid", "inv@wipro.edu", "CSE", 120);

        assertThrows(IllegalArgumentException.class, () -> studentService.createStudent(badMarks));
        verify(studentRepository, never()).existsByEmailIgnoreCase(any());
        verify(studentRepository, never()).save(any());
    }

    @Test
    @DisplayName("deleteStudent deletes record when ID exists")
    void shouldDeleteExistingStudent() {
        when(studentRepository.existsById(1L)).thenReturn(true);

        studentService.deleteStudent(1L);

        verify(studentRepository, times(1)).existsById(1L);
        verify(studentRepository, times(1)).deleteById(1L);
    }

    @Test
    @DisplayName("deleteStudent throws StudentNotFoundException and never calls deleteById()")
    void shouldNotDeleteMissingStudent() {
        when(studentRepository.existsById(50L)).thenReturn(false);

        assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(50L));
        verify(studentRepository, never()).deleteById(50L);
    }
}
