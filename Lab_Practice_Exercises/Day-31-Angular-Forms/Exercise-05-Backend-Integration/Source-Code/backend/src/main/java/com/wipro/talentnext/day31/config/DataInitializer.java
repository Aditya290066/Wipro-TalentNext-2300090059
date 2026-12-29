package com.wipro.talentnext.day31.config;

import com.wipro.talentnext.day31.entity.Student;
import com.wipro.talentnext.day31.repository.StudentRepository;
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
                new Student("Aarav Sharma",   "aarav.sharma@campus.edu",   "9876543210", "Computer Science", 89.0, "template-driven"),
                new Student("Diya Menon",     "diya.menon@campus.edu",     "9876501122", "Information Tech", 94.5, "reactive"),
                new Student("Karan Joshi",    "karan.joshi@campus.edu",    "9811223355", "Electronics",      78.0, "template-driven"),
                new Student("Meera Rao",      "meera.rao@campus.edu",      "9822334466", "Data Science",     91.5, "reactive"),
                new Student("Siddharth Jain", "siddharth.jain@campus.edu", "9833445577", "Mechanical",       72.5, "template-driven")
        );
        for (Student s : seed) {
            if (!repository.existsByEmailIgnoreCase(s.getEmail())) {
                repository.save(s);
            }
        }
    }
}
