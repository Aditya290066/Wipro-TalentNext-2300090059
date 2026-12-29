package com.wipro.talentnext.day30.service;

import com.wipro.talentnext.day30.entity.Student;
import com.wipro.talentnext.day30.exception.DuplicateEmailException;
import com.wipro.talentnext.day30.exception.ResourceNotFoundException;
import com.wipro.talentnext.day30.repository.StudentRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    public Student findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    @Transactional
    public Student create(Student student) {
        String normalizedEmail = student.getEmail().trim().toLowerCase();
        if (repository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException("A student with email '" + normalizedEmail + "' already exists.");
        }
        student.setId(null);
        student.setName(student.getName().trim());
        student.setEmail(normalizedEmail);
        student.setPhone(student.getPhone().trim());
        student.setDepartment(student.getDepartment().trim());
        return repository.save(student);
    }

    @Transactional
    public Student update(Long id, Student payload) {
        Student existing = findById(id);
        String normalizedEmail = payload.getEmail().trim().toLowerCase();
        repository.findByEmailIgnoreCase(normalizedEmail)
                .filter(other -> !other.getId().equals(id))
                .ifPresent(other -> {
                    throw new DuplicateEmailException("Another student already uses email '" + normalizedEmail + "'.");
                });
        existing.setName(payload.getName().trim());
        existing.setEmail(normalizedEmail);
        existing.setPhone(payload.getPhone().trim());
        existing.setDepartment(payload.getDepartment().trim());
        existing.setMarks(payload.getMarks());
        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        Student existing = findById(id);
        repository.delete(existing);
    }
}
