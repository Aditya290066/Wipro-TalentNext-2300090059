package com.wipro.day07.monolith.department;

import com.wipro.day07.monolith.exception.DuplicateResourceException;
import com.wipro.day07.monolith.exception.ResourceNotFoundException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @Transactional(readOnly = true)
    public List<Department> findAll() {
        return departmentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Department findById(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    public Department create(Department department) {
        if (departmentRepository.existsByCode(department.getCode())) {
            throw new DuplicateResourceException("Department code already exists: " + department.getCode());
        }
        return departmentRepository.save(department);
    }

    public Department update(Long id, Department updated) {
        Department existing = findById(id);
        if (!existing.getCode().equals(updated.getCode())
                && departmentRepository.existsByCode(updated.getCode())) {
            throw new DuplicateResourceException("Department code already exists: " + updated.getCode());
        }
        existing.setCode(updated.getCode());
        existing.setName(updated.getName());
        existing.setHeadOfDepartment(updated.getHeadOfDepartment());
        return departmentRepository.save(existing);
    }

    public void delete(Long id) {
        Department existing = findById(id);
        departmentRepository.delete(existing);
    }
}
