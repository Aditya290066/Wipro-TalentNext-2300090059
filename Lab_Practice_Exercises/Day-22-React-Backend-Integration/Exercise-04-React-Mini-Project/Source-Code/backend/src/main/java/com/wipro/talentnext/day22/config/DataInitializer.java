package com.wipro.talentnext.day22.config;

import com.wipro.talentnext.day22.entity.Student;
import com.wipro.talentnext.day22.repository.StudentRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

@Component
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true", matchIfMissing = true)
public class DataInitializer implements CommandLineRunner {

    private final StudentRepository studentRepository;

    public DataInitializer(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public void run(String... args) {
        if (studentRepository.count() > 0) {
            return;
        }
        studentRepository.saveAll(List.of(
                new Student("Aarav Sharma", "Computer Science", "aarav.sharma@campus.edu", 91.5),
                new Student("Diya Patel", "Information Technology", "diya.patel@campus.edu", 94.0),
                new Student("Rohan Verma", "Electronics", "rohan.verma@campus.edu", 82.5),
                new Student("Ananya Rao", "Computer Science", "ananya.rao@campus.edu", 88.0),
                new Student("Kabir Nair", "Mechanical", "kabir.nair@campus.edu", 79.0)
        ));
    }
}
