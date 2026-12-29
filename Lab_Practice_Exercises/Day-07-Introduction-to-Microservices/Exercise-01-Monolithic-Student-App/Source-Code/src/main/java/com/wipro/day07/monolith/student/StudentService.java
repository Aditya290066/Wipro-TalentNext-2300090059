package com.wipro.day07.monolith.student;

import com.wipro.day07.monolith.department.Department;
import com.wipro.day07.monolith.department.DepartmentService;
import com.wipro.day07.monolith.exception.DuplicateResourceException;
import com.wipro.day07.monolith.exception.ResourceNotFoundException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentService {

    private final StudentRepository studentRepository;
    private final DepartmentService departmentService;

    public StudentService(StudentRepository studentRepository, DepartmentService departmentService) {
        this.studentRepository = studentRepository;
        this.departmentService = departmentService;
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
    public List<Student> findByDepartmentId(Long departmentId) {
        departmentService.findById(departmentId);
        return studentRepository.findByDepartmentId(departmentId);
    }

    public Student create(StudentRequest request) {
        if (studentRepository.existsByRollNumber(request.rollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + request.rollNumber());
        }
        if (studentRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Email already exists: " + request.email());
        }
        Department department = departmentService.findById(request.departmentId());
        Student student = new Student(
                request.rollNumber(),
                request.fullName(),
                request.email(),
                request.semester(),
                department
        );
        return studentRepository.save(student);
    }

    public Student update(Long id, StudentRequest request) {
        Student existing = findById(id);
        if (!existing.getRollNumber().equals(request.rollNumber())
                && studentRepository.existsByRollNumber(request.rollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + request.rollNumber());
        }
        if (!existing.getEmail().equals(request.email())
                && studentRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Email already exists: " + request.email());
        }
        Department department = departmentService.findById(request.departmentId());
        existing.setRollNumber(request.rollNumber());
        existing.setFullName(request.fullName());
        existing.setEmail(request.email());
        existing.setSemester(request.semester());
        existing.setDepartment(department);
        return studentRepository.save(existing);
    }

    public void delete(Long id) {
        Student existing = findById(id);
        studentRepository.delete(existing);
    }
}
