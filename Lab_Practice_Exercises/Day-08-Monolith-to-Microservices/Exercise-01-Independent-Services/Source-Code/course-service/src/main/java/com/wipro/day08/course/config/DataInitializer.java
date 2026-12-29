package com.wipro.day08.course.config;

import com.wipro.day08.course.entity.Course;
import com.wipro.day08.course.repository.CourseRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CourseRepository courseRepository;

    public DataInitializer(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Override
    public void run(String... args) {
        if (courseRepository.count() == 0) {
            courseRepository.saveAll(List.of(
                    new Course("CS301", "Spring Boot & REST APIs", 4, "Prof. Sandeep Nair"),
                    new Course("CS302", "Database Systems & JPA", 4, "Prof. Priya Kulkarni"),
                    new Course("IT204", "Distributed Systems", 3, "Prof. Arjun Deshmukh")
            ));
        }
    }
}
