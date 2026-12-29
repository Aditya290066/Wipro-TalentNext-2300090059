package com.wipro.day06.ex03.service;

import com.wipro.day06.ex03.dto.StudentRequest;
import com.wipro.day06.ex03.entity.Student;
import com.wipro.day06.ex03.exception.DuplicateStudentException;
import com.wipro.day06.ex03.exception.StudentNotFoundException;
import com.wipro.day06.ex03.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Transactional(readOnly = true)
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    @Transactional
    public Student createStudent(StudentRequest request) {
        String normalizedEmail = request.getEmail().trim();
        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Student already exists with email: " + normalizedEmail);
        }
        Student student = new Student(
                request.getStudentName().trim(),
                normalizedEmail,
                request.getDepartment().trim(),
                request.getMarks());
        return studentRepository.save(student);
    }

    @Transactional
    public Student updateStudent(Long id, StudentRequest request) {
        Student existing = getStudentById(id);
        String normalizedEmail = request.getEmail().trim();
        if (!existing.getEmail().equalsIgnoreCase(normalizedEmail)
                && studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Another student already uses email: " + normalizedEmail);
        }
        existing.setStudentName(request.getStudentName().trim());
        existing.setEmail(normalizedEmail);
        existing.setDepartment(request.getDepartment().trim());
        existing.setMarks(request.getMarks());
        return studentRepository.save(existing);
    }

    @Transactional
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }
}
