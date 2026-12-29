package com.wipro.day07.monolith.config;

import com.wipro.day07.monolith.course.Course;
import com.wipro.day07.monolith.course.CourseRepository;
import com.wipro.day07.monolith.department.Department;
import com.wipro.day07.monolith.department.DepartmentRepository;
import com.wipro.day07.monolith.marks.Marks;
import com.wipro.day07.monolith.marks.MarksRepository;
import com.wipro.day07.monolith.student.Student;
import com.wipro.day07.monolith.student.StudentRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataInitializer implements CommandLineRunner {

    private final DepartmentRepository departmentRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final MarksRepository marksRepository;

    public DataInitializer(DepartmentRepository departmentRepository,
                           StudentRepository studentRepository,
                           CourseRepository courseRepository,
                           MarksRepository marksRepository) {
        this.departmentRepository = departmentRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
        this.marksRepository = marksRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (departmentRepository.count() == 0
                && studentRepository.count() == 0
                && courseRepository.count() == 0
                && marksRepository.count() == 0) {
            Department cse = departmentRepository.save(new Department("CSE", "Computer Science & Engineering", "Dr. Ananya Rao"));
            departmentRepository.save(new Department("ECE", "Electronics & Communication", "Dr. Vikram Mehta"));
            Department it = departmentRepository.save(new Department("IT", "Information Technology", "Dr. Meera Iyer"));

            Student s1 = studentRepository.save(new Student("CS2026-001", "Aarav Sharma", "aarav.sharma@wipro.edu", 6, cse));
            Student s2 = studentRepository.save(new Student("CS2026-002", "Kavya Menon", "kavya.menon@wipro.edu", 6, cse));
            Student s3 = studentRepository.save(new Student("IT2026-003", "Rohan Verma", "rohan.verma@wipro.edu", 4, it));

            Course c1 = courseRepository.save(new Course("CS301", "Spring Boot & REST APIs", 4, "Prof. Sandeep Nair"));
            Course c2 = courseRepository.save(new Course("CS302", "Database Systems & JPA", 4, "Prof. Priya Kulkarni"));
            Course c3 = courseRepository.save(new Course("IT204", "Distributed Systems", 3, "Prof. Arjun Deshmukh"));

            marksRepository.saveAll(List.of(
                    new Marks(s1, c1, 92, "A+", "FINAL"),
                    new Marks(s1, c2, 85, "A", "FINAL"),
                    new Marks(s2, c1, 88, "A", "FINAL"),
                    new Marks(s3, c3, 79, "B+", "MIDTERM")
            ));
        }
    }
}
