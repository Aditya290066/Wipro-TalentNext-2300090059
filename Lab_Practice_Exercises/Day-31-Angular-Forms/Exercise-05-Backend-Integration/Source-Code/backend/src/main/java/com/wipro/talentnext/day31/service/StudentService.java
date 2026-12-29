package com.wipro.talentnext.day31.service;

import com.wipro.talentnext.day31.entity.Student;
import com.wipro.talentnext.day31.exception.DuplicateEmailException;
import com.wipro.talentnext.day31.exception.ResourceNotFoundException;
import com.wipro.talentnext.day31.repository.StudentRepository;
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
        return repository.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    public Student findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    @Transactional
    public Student create(Student student) {
        String normalizedEmail = student.getEmail().trim().toLowerCase();
        if (repository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException("Email '" + normalizedEmail + "' is already registered.");
        }
        student.setId(null);
        student.setName(student.getName().trim());
        student.setEmail(normalizedEmail);
        student.setPhone(student.getPhone().trim());
        student.setDepartment(student.getDepartment().trim());
        if (student.getFormType() == null || student.getFormType().isBlank()) {
            student.setFormType("reactive");
        }
        return repository.save(student);
    }

    @Transactional
    public Student update(Long id, Student payload) {
        Student existing = findById(id);
        String normalizedEmail = payload.getEmail().trim().toLowerCase();
        repository.findByEmailIgnoreCase(normalizedEmail)
                .filter(other -> !other.getId().equals(id))
                .ifPresent(other -> {
                    throw new DuplicateEmailException("Email '" + normalizedEmail + "' is already used by another student.");
                });
        existing.setName(payload.getName().trim());
        existing.setEmail(normalizedEmail);
        existing.setPhone(payload.getPhone().trim());
        existing.setDepartment(payload.getDepartment().trim());
        existing.setMarks(payload.getMarks());
        if (payload.getFormType() != null && !payload.getFormType().isBlank()) {
            existing.setFormType(payload.getFormType());
        }
        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
