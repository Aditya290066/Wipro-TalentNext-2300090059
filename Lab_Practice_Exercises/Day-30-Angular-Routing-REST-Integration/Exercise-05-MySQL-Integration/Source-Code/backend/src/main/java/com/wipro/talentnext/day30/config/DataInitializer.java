package com.wipro.talentnext.day30.config;

import com.wipro.talentnext.day30.entity.Student;
import com.wipro.talentnext.day30.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final StudentRepository repository;

    public DataInitializer(StudentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        List<Student> seed = List.of(
                new Student("Aarav Sharma",   "aarav.sharma@campus.edu",   "9876543210", "Computer Science", 88.5),
                new Student("Priya Nair",     "priya.nair@campus.edu",     "9876501234", "Information Tech", 92.0),
                new Student("Rohan Verma",    "rohan.verma@campus.edu",    "9811223344", "Electronics",      76.5),
                new Student("Sneha Kulkarni", "sneha.kulkarni@campus.edu", "9822334455", "Computer Science", 95.0),
                new Student("Vikram Patel",   "vikram.patel@campus.edu",   "9833445566", "Mechanical",       69.0),
                new Student("Ananya Iyer",    "ananya.iyer@campus.edu",    "9844556677", "Data Science",     84.5)
        );
        for (Student s : seed) {
            if (!repository.existsByEmailIgnoreCase(s.getEmail())) {
                repository.save(s);
            }
        }
    }
}
