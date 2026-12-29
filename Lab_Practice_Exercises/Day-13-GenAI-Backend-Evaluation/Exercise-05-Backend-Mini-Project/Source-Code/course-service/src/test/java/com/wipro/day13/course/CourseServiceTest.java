package com.wipro.day13.course;

import com.wipro.day13.course.dto.CourseRequest;
import com.wipro.day13.course.dto.CourseResponse;
import com.wipro.day13.course.entity.Course;
import com.wipro.day13.course.exception.CourseNotFoundException;
import com.wipro.day13.course.exception.DuplicateCourseException;
import com.wipro.day13.course.repository.CourseRepository;
import com.wipro.day13.course.service.CourseService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    @Test
    void createCourseSucceedsAndUppercasesCode() {
        CourseRequest req = new CourseRequest("cs401", "AI Systems", 4, "Computer Science");
        when(courseRepository.existsByCodeIgnoreCase("cs401")).thenReturn(false);
        when(courseRepository.save(any(Course.class)))
                .thenReturn(new Course(10L, "CS401", "AI Systems", 4, "Computer Science"));

        CourseResponse response = courseService.create(req);
        assertThat(response.id()).isEqualTo(10L);
        assertThat(response.code()).isEqualTo("CS401");
    }

    @Test
    void createDuplicateCourseThrowsConflict() {
        CourseRequest req = new CourseRequest("CS301", "Duplicate", 4, "Computer Science");
        when(courseRepository.existsByCodeIgnoreCase("CS301")).thenReturn(true);

        assertThatThrownBy(() -> courseService.create(req))
                .isInstanceOf(DuplicateCourseException.class)
                .hasMessageContaining("CS301");
    }

    @Test
    void findByIdMissingThrowsNotFound() {
        when(courseRepository.findById(99L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> courseService.findById(99L))
                .isInstanceOf(CourseNotFoundException.class);
    }
}
