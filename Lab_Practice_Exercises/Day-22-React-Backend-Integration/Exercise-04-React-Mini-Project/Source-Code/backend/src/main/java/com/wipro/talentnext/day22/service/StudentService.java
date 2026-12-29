package com.wipro.talentnext.day22.service;

import com.wipro.talentnext.day22.entity.Student;
import com.wipro.talentnext.day22.exception.DuplicateEmailException;
import com.wipro.talentnext.day22.exception.ResourceNotFoundException;
import com.wipro.talentnext.day22.repository.StudentRepository;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Transactional(readOnly = true)
    public List<Student> getAllStudents() {
        return studentRepository.findAll(Sort.by(Sort.Direction.ASC, "studentId"));
    }

    @Transactional(readOnly = true)
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Student> searchStudents(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return getAllStudents();
        }
        return studentRepository.searchByKeyword(keyword.trim());
    }

    public Student createStudent(Student request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException("A student with email already exists: " + normalizedEmail);
        }
        Student student = new Student(
                request.getStudentName().trim(),
                request.getDepartment().trim(),
                normalizedEmail,
                request.getMarks()
        );
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, Student request) {
        Student existing = getStudentById(id);
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCaseAndStudentIdNot(normalizedEmail, id)) {
            throw new DuplicateEmailException("Another student already uses email: " + normalizedEmail);
        }
        existing.setStudentName(request.getStudentName().trim());
        existing.setDepartment(request.getDepartment().trim());
        existing.setEmail(normalizedEmail);
        existing.setMarks(request.getMarks());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }
}
