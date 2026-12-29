package com.wipro.day11.student;

import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:h2:mem:day11student;DB_CLOSE_DELAY=-1",
        "spring.datasource.driver-class-name=org.h2.Driver",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "eureka.client.enabled=false"
})
class StudentCircuitBreakerTest {

    @Autowired
    private StudentService studentService;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CircuitBreakerRegistry circuitBreakerRegistry;

    @MockitoBean
    private CourseClient courseClient;

    @Test
    void returnsFallbackWhenCourseServiceFails() {
        studentRepository.deleteAll();
        Student student = studentRepository.save(
                new Student(null, "Aarav Sharma", "aarav@wipro.edu", "CS", 1L));

        when(courseClient.getCourseById(1L))
                .thenThrow(new RuntimeException("Connection refused"));

        StudentCourseResponse response = studentService.getStudentWithCourse(student.getId());

        assertThat(response.fallback()).isTrue();
        assertThat(response.course().courseCode()).isEqualTo("FALLBACK");
        assertThat(circuitBreakerRegistry.circuitBreaker("courseServiceCB")).isNotNull();
    }
}
