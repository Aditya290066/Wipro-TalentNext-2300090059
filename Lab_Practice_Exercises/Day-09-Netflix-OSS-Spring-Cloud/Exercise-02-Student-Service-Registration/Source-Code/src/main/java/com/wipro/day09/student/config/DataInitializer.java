package com.wipro.day09.student.config;

import com.wipro.day09.student.entity.Student;
import com.wipro.day09.student.repository.StudentRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final StudentRepository studentRepository;

    public DataInitializer(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public void run(String... args) {
        if (studentRepository.count() == 0) {
            studentRepository.saveAll(List.of(
                    new Student("CS2026-001", "Aarav Sharma", "aarav.sharma@wipro.edu", "CSE", 6),
                    new Student("CS2026-002", "Kavya Menon", "kavya.menon@wipro.edu", "CSE", 6),
                    new Student("IT2026-003", "Rohan Verma", "rohan.verma@wipro.edu", "IT", 4)
            ));
        }
    }
}
