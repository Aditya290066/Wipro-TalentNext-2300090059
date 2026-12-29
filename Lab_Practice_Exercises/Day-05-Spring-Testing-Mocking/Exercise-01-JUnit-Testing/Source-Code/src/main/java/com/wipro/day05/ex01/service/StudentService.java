package com.wipro.day05.ex01.service;

import com.wipro.day05.ex01.entity.Student;
import com.wipro.day05.ex01.exception.DuplicateStudentException;
import com.wipro.day05.ex01.exception.StudentNotFoundException;
import com.wipro.day05.ex01.repository.StudentRepository;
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
        if (studentRepository.existsByEmailIgnoreCase(student.getEmail())) {
            throw new DuplicateStudentException("Student already exists with email: " + student.getEmail());
        }
        return studentRepository.save(student);
    }

    @Transactional
    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        validateMarks(updated.getMarks());
        if (!existing.getEmail().equalsIgnoreCase(updated.getEmail())
                && studentRepository.existsByEmailIgnoreCase(updated.getEmail())) {
            throw new DuplicateStudentException("Another student already uses email: " + updated.getEmail());
        }
        existing.setStudentName(updated.getStudentName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(updated.getDepartment());
        existing.setMarks(updated.getMarks());
        return studentRepository.save(existing);
    }

    @Transactional
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }

    public String calculateGrade(int marks) {
        validateMarks(marks);
        if (marks >= 90) {
            return "A+";
        } else if (marks >= 80) {
            return "A";
        } else if (marks >= 70) {
            return "B";
        } else if (marks >= 60) {
            return "C";
        } else if (marks >= 40) {
            return "D";
        }
        return "F";
    }

    public boolean isPassing(int marks) {
        validateMarks(marks);
        return marks >= 40;
    }

    private void validateMarks(Integer marks) {
        if (marks == null || marks < 0 || marks > 100) {
            throw new IllegalArgumentException("Marks must be between 0 and 100");
        }
    }
}
