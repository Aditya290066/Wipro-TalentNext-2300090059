package com.wipro.talentnext.day03.paging.config;

import com.wipro.talentnext.day03.paging.entity.Student;
import com.wipro.talentnext.day03.paging.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedPagingStudents(StudentRepository studentRepository) {
        return args -> {
            if (studentRepository.count() == 0) {
                studentRepository.saveAll(List.of(
                        new Student("Aarav Sharma", "CSE", "aarav.p@university.edu", 88.5),
                        new Student("Diya Patel", "CSE", "diya.p@university.edu", 94.0),
                        new Student("Kabir Mehta", "IT", "kabir.p@university.edu", 68.0),
                        new Student("Riya Gupta", "ECE", "riya.p@university.edu", 81.5),
                        new Student("Arjun Nair", "AI&ML", "arjun.p@university.edu", 90.0),
                        new Student("Meera Iyer", "CSE", "meera.p@university.edu", 76.5),
                        new Student("Vikram Rao", "IT", "vikram.p@university.edu", 84.0),
                        new Student("Ananya Das", "CSE", "ananya.p@university.edu", 91.5)
                ));
            }
        };
    }
}
