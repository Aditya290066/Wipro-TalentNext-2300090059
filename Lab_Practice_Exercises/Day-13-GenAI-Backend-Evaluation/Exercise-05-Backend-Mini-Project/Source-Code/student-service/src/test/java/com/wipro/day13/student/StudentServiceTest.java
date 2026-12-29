package com.wipro.day13.student;

import com.wipro.day13.student.client.CourseClient;
import com.wipro.day13.student.client.MarksClient;
import com.wipro.day13.student.dto.CourseDto;
import com.wipro.day13.student.dto.MarkDto;
import com.wipro.day13.student.dto.StudentDetailsResponse;
import com.wipro.day13.student.dto.StudentRequest;
import com.wipro.day13.student.dto.StudentResponse;
import com.wipro.day13.student.entity.Student;
import com.wipro.day13.student.event.StudentEvent;
import com.wipro.day13.student.event.StudentEventProducer;
import com.wipro.day13.student.exception.DuplicateStudentException;
import com.wipro.day13.student.exception.StudentNotFoundException;
import com.wipro.day13.student.repository.StudentRepository;
import com.wipro.day13.student.service.AcademicClientService;
import com.wipro.day13.student.service.StudentService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock private StudentRepository studentRepository;
    @Mock private AcademicClientService academicClientService;
    @Mock private StudentEventProducer studentEventProducer;
    @Mock private MarksClient marksClient;
    @Mock private CourseClient courseClient;

    @InjectMocks private StudentService studentService;

    @Test
    void registerNormalizesEmailAndPublishesEvent() {
        StudentRequest req = new StudentRequest("Meera Rao", "MEERA.RAO@WIPRO.EDU", "CS", 5);
        when(studentRepository.existsByEmailIgnoreCase("meera.rao@wipro.edu")).thenReturn(false);
        when(studentRepository.save(any(Student.class)))
                .thenReturn(new Student(10L, "Meera Rao", "meera.rao@wipro.edu", "CS", 5));

        StudentResponse response = studentService.register(req);

        assertThat(response.id()).isEqualTo(10L);
        assertThat(response.email()).isEqualTo("meera.rao@wipro.edu");
        verify(studentEventProducer).publish(any(StudentEvent.class));
    }

    @Test
    void registerDuplicateEmailThrowsConflictException() {
        StudentRequest req = new StudentRequest("Dup", "aarav.sharma@wipro.edu", "CS", 6);
        when(studentRepository.existsByEmailIgnoreCase("aarav.sharma@wipro.edu")).thenReturn(true);

        assertThatThrownBy(() -> studentService.register(req))
                .isInstanceOf(DuplicateStudentException.class)
                .hasMessageContaining("aarav.sharma@wipro.edu");
        verify(studentEventProducer, never()).publish(any());
    }

    @Test
    void findByIdMissingThrowsNotFound() {
        when(studentRepository.findById(404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> studentService.findById(404L))
                .isInstanceOf(StudentNotFoundException.class);
    }

    @Test
    void getStudentDetailsAggregatesMarksAndUniqueCourses() {
        Student s = new Student(1L, "Aarav Sharma", "aarav.sharma@wipro.edu", "CS", 6);
        when(studentRepository.findById(1L)).thenReturn(Optional.of(s));
        when(academicClientService.fetchMarks(1L)).thenReturn(List.of(
                new MarkDto(1L, 1L, 1L, 92, "A+", "FINAL"),
                new MarkDto(2L, 1L, 2L, 85, "A", "FINAL")));
        when(academicClientService.fetchCourse(1L)).thenReturn(new CourseDto(1L, "CS301", "Microservices", 4, "CS"));
        when(academicClientService.fetchCourse(2L)).thenReturn(new CourseDto(2L, "CS302", "Distributed Systems", 4, "CS"));

        StudentDetailsResponse details = studentService.getStudentDetails(1L);

        assertThat(details.student().name()).isEqualTo("Aarav Sharma");
        assertThat(details.marks()).hasSize(2);
        assertThat(details.courses()).hasSize(2);
        assertThat(details.marksServiceAvailable()).isTrue();
        assertThat(details.courseServiceAvailable()).isTrue();
    }

    @Test
    void fallbackReturnsGracefulDegradedCourseAndEmptyMarks() {
        AcademicClientService svc = new AcademicClientService(marksClient, courseClient);
        assertThat(svc.marksFallback(1L, new RuntimeException("down"))).isEmpty();
        assertThat(svc.courseFallback(5L, new RuntimeException("down")).code()).isEqualTo("UNAVAILABLE");
    }
}
