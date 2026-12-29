package com.wipro.day13.student.service;

import com.wipro.day13.student.dto.*;
import com.wipro.day13.student.entity.Student;
import com.wipro.day13.student.event.StudentEvent;
import com.wipro.day13.student.event.StudentEventProducer;
import com.wipro.day13.student.exception.DuplicateStudentException;
import com.wipro.day13.student.exception.StudentNotFoundException;
import com.wipro.day13.student.repository.StudentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentService.class);

    private final StudentRepository studentRepository;
    private final AcademicClientService academicClientService;
    private final StudentEventProducer studentEventProducer;

    public StudentService(StudentRepository studentRepository,
                          AcademicClientService academicClientService,
                          StudentEventProducer studentEventProducer) {
        this.studentRepository = studentRepository;
        this.academicClientService = academicClientService;
        this.studentEventProducer = studentEventProducer;
    }

    @Transactional(readOnly = true)
    public List<StudentResponse> findAll() {
        return studentRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public StudentResponse findById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id: " + id));
        return toResponse(student);
    }

    @Transactional
    public StudentResponse register(StudentRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Student already registered with email: " + normalizedEmail);
        }
        Student entity = new Student(null,
                request.name().trim(),
                normalizedEmail,
                request.department().trim(),
                request.semester());
        Student saved = studentRepository.save(entity);
        log.info("Registered student id={} email={}", saved.getId(), saved.getEmail());
        studentEventProducer.publish(new StudentEvent(
                saved.getId(), saved.getName(), saved.getEmail(), "STUDENT_CREATED"));
        return toResponse(saved);
    }

    @Transactional
    public StudentResponse update(Long id, StudentRequest request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id: " + id));
        String normalizedEmail = request.email().trim().toLowerCase();
        if (!existing.getEmail().equalsIgnoreCase(normalizedEmail)
                && studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Student already registered with email: " + normalizedEmail);
        }
        existing.setName(request.name().trim());
        existing.setEmail(normalizedEmail);
        existing.setDepartment(request.department().trim());
        existing.setSemester(request.semester());
        Student saved = studentRepository.save(existing);
        log.info("Updated student id={}", saved.getId());
        return toResponse(saved);
    }

    @Transactional
    public void delete(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException("Student not found with id: " + id);
        }
        studentRepository.deleteById(id);
        log.info("Deleted student id={}", id);
    }

    @Transactional(readOnly = true)
    public StudentDetailsResponse getStudentDetails(Long id) {
        StudentResponse student = findById(id);
        List<MarkDto> marks = academicClientService.fetchMarks(id);
        boolean marksUp = !marks.isEmpty();

        Map<Long, CourseDto> uniqueCourses = new LinkedHashMap<>();
        boolean courseUp = true;
        for (MarkDto mark : marks) {
            if (!uniqueCourses.containsKey(mark.courseId())) {
                CourseDto course = academicClientService.fetchCourse(mark.courseId());
                if ("UNAVAILABLE".equals(course.code())) {
                    courseUp = false;
                }
                uniqueCourses.put(mark.courseId(), course);
            }
        }

        return new StudentDetailsResponse(
                student,
                marks,
                List.copyOf(uniqueCourses.values()),
                marksUp,
                courseUp
        );
    }

    private StudentResponse toResponse(Student student) {
        return new StudentResponse(student.getId(), student.getName(), student.getEmail(),
                student.getDepartment(), student.getSemester(), student.getCreatedAt());
    }
}
