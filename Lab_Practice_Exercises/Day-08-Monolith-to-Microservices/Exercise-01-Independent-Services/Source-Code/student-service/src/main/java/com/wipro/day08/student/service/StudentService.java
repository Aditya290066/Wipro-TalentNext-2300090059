package com.wipro.day08.student.service;

import com.wipro.day08.student.entity.Student;
import com.wipro.day08.student.exception.DuplicateResourceException;
import com.wipro.day08.student.exception.ResourceNotFoundException;
import com.wipro.day08.student.repository.StudentRepository;
import java.util.List;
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
    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Student findById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Student> findByDepartmentCode(String departmentCode) {
        return studentRepository.findByDepartmentCode(departmentCode);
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
