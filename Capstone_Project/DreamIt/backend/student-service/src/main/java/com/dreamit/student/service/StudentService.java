package com.dreamit.student.service;

import com.dreamit.student.dto.StudentDtos.*;
import com.dreamit.student.entity.AcademicDetails;
import com.dreamit.student.entity.Student;
import com.dreamit.student.entity.StudentSkill;
import com.dreamit.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final Path resumeDir;

    public StudentService(
            StudentRepository studentRepository,
            @Value("${dreamit.resume-dir:./data/resumes}") String resumeDir
    ) {
        this.studentRepository = studentRepository;
        this.resumeDir = Path.of(resumeDir).toAbsolutePath().normalize();
    }

    @Transactional(readOnly = true)
    public Page<StudentResponse> search(String dept, Integer year, BigDecimal minCgpa, Integer maxBacklogs, String q, Pageable pageable) {
        return studentRepository.search(dept, year, minCgpa, maxBacklogs, q, pageable).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public List<StudentResponse> findAllActive() {
        return studentRepository.findByArchivedFalse().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public StudentResponse getById(Long id) {
        return toResponse(findEntity(id));
    }

    @Transactional(readOnly = true)
    public StudentResponse getByAuthUserId(Long authUserId) {
        Student s = studentRepository.findByAuthUserId(authUserId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student profile not found."));
        return toResponse(s);
    }

    @Transactional
    public StudentResponse create(StudentCreateRequest req) {
        if (studentRepository.existsByEmailIgnoreCase(req.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "A student with this email already exists.");
        }
        if (studentRepository.existsByStudentIdIgnoreCase(req.studentId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "A student with this Student ID already exists.");
        }
        Student s = new Student();
        s.setAuthUserId(req.authUserId());
        s.setStudentId(req.studentId().trim().toUpperCase());
        s.setFullName(req.fullName().trim());
        s.setEmail(req.email().trim().toLowerCase());
        s.setPhoneNumber(req.phoneNumber());
        s.setDepartment(req.department());
        s.setSpecialization(req.specialization());
        s.setGraduationYear(req.graduationYear());

        AcademicDetails acad = new AcademicDetails();
        acad.setStudent(s);
        acad.setCgpa(req.cgpa() == null ? BigDecimal.ZERO : req.cgpa());
        acad.setTenthPercentage(req.tenthPercentage() == null ? BigDecimal.ZERO : req.tenthPercentage());
        acad.setTwelfthPercentage(req.twelfthPercentage() == null ? BigDecimal.ZERO : req.twelfthPercentage());
        acad.setActiveBacklogs(req.activeBacklogs() == null ? 0 : req.activeBacklogs());
        acad.setVerificationStatus(AcademicDetails.VerificationStatus.PENDING);
        s.setAcademicDetails(acad);

        return toResponse(studentRepository.save(s));
    }

    @Transactional
    public StudentResponse updateProfile(Long id, StudentUpdateRequest req) {
        Student s = findEntity(id);
        if (req.fullName() != null && !req.fullName().isBlank()) s.setFullName(req.fullName().trim());
        if (req.phoneNumber() != null) s.setPhoneNumber(req.phoneNumber());
        if (req.department() != null && !req.department().isBlank()) s.setDepartment(req.department());
        if (req.specialization() != null) s.setSpecialization(req.specialization());
        if (req.graduationYear() != null) s.setGraduationYear(req.graduationYear());
        if (req.careerObjective() != null) s.setCareerObjective(req.careerObjective());
        if (req.githubUrl() != null) s.setGithubUrl(req.githubUrl());
        if (req.linkedinUrl() != null) s.setLinkedinUrl(req.linkedinUrl());
        if (req.portfolioUrl() != null) s.setPortfolioUrl(req.portfolioUrl());

        if (req.technicalSkills() != null || req.softSkills() != null) {
            s.getSkills().clear();
            if (req.technicalSkills() != null) {
                for (String sk : req.technicalSkills()) {
                    StudentSkill entity = new StudentSkill();
                    entity.setStudent(s);
                    entity.setSkillName(sk.trim());
                    entity.setSkillType("TECHNICAL");
                    s.getSkills().add(entity);
                }
            }
            if (req.softSkills() != null) {
                for (String sk : req.softSkills()) {
                    StudentSkill entity = new StudentSkill();
                    entity.setStudent(s);
                    entity.setSkillName(sk.trim());
                    entity.setSkillType("SOFT");
                    s.getSkills().add(entity);
                }
            }
        }
        return toResponse(studentRepository.save(s));
    }

    @Transactional
    public StudentResponse updateAcademics(Long id, AcademicsUpdateRequest req) {
        Student s = findEntity(id);
        AcademicDetails a = s.getAcademicDetails();
        if (a == null) {
            a = new AcademicDetails();
            a.setStudent(s);
            s.setAcademicDetails(a);
        }
        a.setTenthBoard(req.tenthBoard());
        a.setTenthPercentage(req.tenthPercentage());
        a.setTwelfthBoard(req.twelfthBoard());
        a.setTwelfthPercentage(req.twelfthPercentage());
        a.setCgpa(req.cgpa());
        a.setActiveBacklogs(req.activeBacklogs());
        a.setClearedBacklogs(req.clearedBacklogs());
        // Mandatory rule: academic edits require re-verification by admin
        a.setVerificationStatus(AcademicDetails.VerificationStatus.PENDING);
        a.setVerifiedAt(null);
        a.setVerifiedBy(null);
        return toResponse(studentRepository.save(s));
    }

    @Transactional
    public StudentResponse verifyAcademics(Long id, String status, String adminEmail) {
        Student s = findEntity(id);
        AcademicDetails a = s.getAcademicDetails();
        if (a == null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No academic details found for student.");
        AcademicDetails.VerificationStatus next = AcademicDetails.VerificationStatus.valueOf(status.toUpperCase());
        a.setVerificationStatus(next);
        a.setVerifiedBy(adminEmail);
        a.setVerifiedAt(next == AcademicDetails.VerificationStatus.VERIFIED ? Instant.now() : null);
        return toResponse(studentRepository.save(s));
    }

    @Transactional
    public void archive(Long id) {
        Student s = findEntity(id);
        s.setArchived(true);
        studentRepository.save(s);
    }

    @Transactional
    public String uploadResume(Long id, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Resume file is required.");
        }
        String ct = file.getContentType();
        if (ct == null || !ct.equalsIgnoreCase("application/pdf")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only PDF resumes are accepted.");
        }
        if (file.getSize() > 5L * 1024 * 1024) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Resume file must be 5 MB or smaller.");
        }
        Student s = findEntity(id);
        try {
            Files.createDirectories(resumeDir);
            String safeName = UUID.randomUUID() + ".pdf";
            Path target = resumeDir.resolve(safeName).normalize();
            if (!target.startsWith(resumeDir)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid file path.");
            }
            file.transferTo(target);
            s.setResumeReference(safeName);
            s.setResumeOriginalName(file.getOriginalFilename());
            studentRepository.save(s);
            return safeName;
        } catch (IOException ex) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to store resume file.");
        }
    }

    @Transactional(readOnly = true)
    public Path getResumePath(Long id) {
        Student s = findEntity(id);
        if (s.getResumeReference() == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No resume uploaded for this student.");
        }
        Path path = resumeDir.resolve(s.getResumeReference()).normalize();
        if (!path.startsWith(resumeDir) || !Files.exists(path)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Resume file not found.");
        }
        return path;
    }

    private Student findEntity(Long id) {
        return studentRepository.findById(id)
                .filter(s -> !s.isArchived())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found."));
    }

    public StudentResponse toResponse(Student s) {
        AcademicDetails a = s.getAcademicDetails();
        AcademicsDto acadDto = a == null ? null : new AcademicsDto(
                a.getTenthBoard(),
                a.getTenthPercentage(),
                a.getTwelfthBoard(),
                a.getTwelfthPercentage(),
                a.getCgpa(),
                a.getActiveBacklogs(),
                a.getClearedBacklogs(),
                s.getGraduationYear(),
                capitalize(a.getVerificationStatus().name()),
                a.getVerifiedBy(),
                a.getVerifiedAt() == null ? null : a.getVerifiedAt().toString()
        );
        List<String> tech = s.getSkills().stream().filter(k -> "TECHNICAL".equalsIgnoreCase(k.getSkillType())).map(StudentSkill::getSkillName).toList();
        List<String> soft = s.getSkills().stream().filter(k -> "SOFT".equalsIgnoreCase(k.getSkillType())).map(StudentSkill::getSkillName).toList();
        return new StudentResponse(
                s.getId(), s.getAuthUserId(), s.getStudentId(), s.getFullName(), s.getEmail(),
                s.getPhoneNumber(), s.getDepartment(), s.getSpecialization(), s.getGraduationYear(),
                s.getCareerObjective(), tech, soft, s.getGithubUrl(), s.getLinkedinUrl(),
                s.getPortfolioUrl(), s.getResumeOriginalName(), acadDto
        );
    }

    private String capitalize(String s) {
        return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();
    }
}
