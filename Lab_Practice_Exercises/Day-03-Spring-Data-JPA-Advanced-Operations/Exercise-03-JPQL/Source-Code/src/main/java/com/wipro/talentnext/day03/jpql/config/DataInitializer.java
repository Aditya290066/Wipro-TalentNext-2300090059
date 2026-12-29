package com.wipro.talentnext.day03.jpql.config;

import com.wipro.talentnext.day03.jpql.entity.Department;
import com.wipro.talentnext.day03.jpql.entity.Student;
import com.wipro.talentnext.day03.jpql.repository.DepartmentRepository;
import com.wipro.talentnext.day03.jpql.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedJpqlData(DepartmentRepository deptRepo, StudentRepository studentRepo) {
        return args -> {
            if (deptRepo.count() == 0 && studentRepo.count() == 0) {
                Department cse = deptRepo.save(new Department("Computer Science"));
                Department ece = deptRepo.save(new Department("Electronics"));
                Department it = deptRepo.save(new Department("Information Technology"));

                studentRepo.saveAll(List.of(
                        new Student("Aarav Sharma", "CSE", "aarav.j@university.edu", 88.5, cse),
                        new Student("Diya Patel", "CSE", "diya.j@university.edu", 94.0, cse),
                        new Student("Kabir Mehta", "IT", "kabir.j@university.edu", 68.0, it),
                        new Student("Riya Gupta", "ECE", "riya.j@university.edu", 81.5, ece),
                        new Student("Meera Iyer", "CSE", "meera.j@university.edu", 76.5, cse),
                        new Student("Arjun Nair", "IT", "arjun.j@university.edu", 90.0, it)
                ));
            }
        };
    }
}
