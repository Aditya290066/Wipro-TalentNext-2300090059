package com.wipro.day04.ex03.service;

import com.wipro.day04.ex03.entity.Student;
import com.wipro.day04.ex03.exception.DuplicateStudentException;
import com.wipro.day04.ex03.exception.InvalidMarksException;
import com.wipro.day04.ex03.exception.StudentNotFoundException;
import com.wipro.day04.ex03.repository.StudentRepository;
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
    public Student createStudent(Student student) {
        validateMarks(student.getMarks());

        if (student.getId() != null && studentRepository.existsById(student.getId())) {
            throw new DuplicateStudentException("Student already exists with id: " + student.getId());
        }

        String normalizedEmail = student.getEmail().trim();
        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Student already exists with email: " + normalizedEmail);
        }

        student.setId(null);
        student.setStudentName(student.getStudentName().trim());
        student.setEmail(normalizedEmail);
        student.setDepartment(student.getDepartment().trim());
        return studentRepository.save(student);
    }

    @Transactional
    public Student updateStudent(Long id, Student updatedStudent) {
        Student existing = getStudentById(id);
        validateMarks(updatedStudent.getMarks());

        String normalizedEmail = updatedStudent.getEmail().trim();
        if (!existing.getEmail().equalsIgnoreCase(normalizedEmail)
                && studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Another student already uses email: " + normalizedEmail);
        }

        existing.setStudentName(updatedStudent.getStudentName().trim());
        existing.setEmail(normalizedEmail);
        existing.setDepartment(updatedStudent.getDepartment().trim());
        existing.setMarks(updatedStudent.getMarks());
        return studentRepository.save(existing);
    }

    @Transactional
    public Student updateMarks(Long id, Integer marks) {
        Student existing = getStudentById(id);
        validateMarks(marks);
        existing.setMarks(marks);
        return studentRepository.save(existing);
    }

    @Transactional
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }

    private void validateMarks(Integer marks) {
        if (marks == null || marks < 0 || marks > 100) {
            throw new InvalidMarksException(marks);
        }
    }
}
