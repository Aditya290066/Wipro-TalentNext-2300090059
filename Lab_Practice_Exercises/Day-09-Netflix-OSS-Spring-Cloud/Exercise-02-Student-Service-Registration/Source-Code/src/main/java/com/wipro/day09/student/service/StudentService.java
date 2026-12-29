package com.wipro.day09.student.service;

import com.wipro.day09.student.client.CourseClient;
import com.wipro.day09.student.client.MarksClient;
import com.wipro.day09.student.dto.CourseDto;
import com.wipro.day09.student.dto.MarksDto;
import com.wipro.day09.student.dto.StudentDetailsResponse;
import com.wipro.day09.student.entity.Student;
import com.wipro.day09.student.exception.DuplicateResourceException;
import com.wipro.day09.student.exception.ResourceNotFoundException;
import com.wipro.day09.student.repository.StudentRepository;
import feign.FeignException;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentService {

    private final StudentRepository studentRepository;
    private final CourseClient courseClient;
    private final MarksClient marksClient;

    public StudentService(StudentRepository studentRepository,
                          CourseClient courseClient,
                          MarksClient marksClient) {
        this.studentRepository = studentRepository;
        this.courseClient = courseClient;
        this.marksClient = marksClient;
    }

    @Transactional(readOnly = true)
    public List<Student> findAll() { return studentRepository.findAll(); }

    @Transactional(readOnly = true)
    public Student findById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public StudentDetailsResponse getStudentDetails(Long id) {
        Student student = findById(id);

        List<MarksDto> marks;
        try {
            marks = marksClient.getMarksByStudentId(id);
        } catch (FeignException ex) {
            marks = List.of();
        }

        List<CourseDto> courses = new ArrayList<>();
        Set<Long> courseIds = new LinkedHashSet<>();
        for (MarksDto mark : marks) {
            if (mark.courseId() != null) {
                courseIds.add(mark.courseId());
            }
        }

        if (courseIds.isEmpty()) {
            try {
                courses = courseClient.getAllCourses();
            } catch (FeignException ex) {
                courses = List.of();
            }
        } else {
            for (Long courseId : courseIds) {
                try {
                    courses.add(courseClient.getCourseById(courseId));
                } catch (FeignException ex) {
                    courses.add(new CourseDto(courseId, "UNAVAILABLE", "Course lookup unavailable", 0, "N/A"));
                }
            }
        }

        return new StudentDetailsResponse(student, courses, marks);
    }

    public Student create(Student student) {
        if (studentRepository.existsByRollNumber(student.getRollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + student.getRollNumber());
        }
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new DuplicateResourceException("Email already exists: " + student.getEmail());
        }
        return studentRepository.save(student);
    }

    public Student update(Long id, Student updated) {
        Student existing = findById(id);
        if (!existing.getRollNumber().equals(updated.getRollNumber())
                && studentRepository.existsByRollNumber(updated.getRollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + updated.getRollNumber());
        }
        if (!existing.getEmail().equals(updated.getEmail())
                && studentRepository.existsByEmail(updated.getEmail())) {
            throw new DuplicateResourceException("Email already exists: " + updated.getEmail());
        }
        existing.setRollNumber(updated.getRollNumber());
        existing.setFullName(updated.getFullName());
        existing.setEmail(updated.getEmail());
        existing.setDepartmentCode(updated.getDepartmentCode());
        existing.setSemester(updated.getSemester());
        return studentRepository.save(existing);
    }

    public void delete(Long id) {
        studentRepository.delete(findById(id));
    }
}
