package com.dreamit.student.controller;

import com.dreamit.student.dto.StudentDtos.*;
import com.dreamit.student.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;

@RestController
public class StudentController {

    private final StudentService studentService;
    private final String internalSecret;

    public StudentController(
            StudentService studentService,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.studentService = studentService;
        this.internalSecret = internalSecret;
    }

    @GetMapping("/api/students")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public Page<StudentResponse> list(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) Integer graduationYear,
            @RequestParam(required = false) BigDecimal minCgpa,
            @RequestParam(required = false) Integer maxBacklogs,
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "fullName") String sortBy
    ) {
        int boundedSize = Math.min(Math.max(size, 1), 100);
        return studentService.search(department, graduationYear, minCgpa, maxBacklogs, q, PageRequest.of(page, boundedSize, Sort.by(sortBy)));
    }

    @GetMapping("/api/students/me")
    @PreAuthorize("hasRole('STUDENT')")
    public StudentResponse me(@AuthenticationPrincipal Jwt jwt) {
        return studentService.getByAuthUserId(Long.parseLong(jwt.getSubject()));
    }

    @GetMapping("/api/students/{id}")
    public StudentResponse getById(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        StudentResponse res = studentService.getById(id);
        enforceSelfOrAdminOrRecruiter(jwt, res.authUserId());
        return res;
    }

    @PostMapping("/api/students")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<StudentResponse> create(@Valid @RequestBody StudentCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(studentService.create(request));
    }

    @PutMapping("/api/students/{id}")
    public StudentResponse update(@PathVariable Long id, @Valid @RequestBody StudentUpdateRequest request, @AuthenticationPrincipal Jwt jwt) {
        StudentResponse existing = studentService.getById(id);
        enforceSelfOrAdmin(jwt, existing.authUserId());
        return studentService.updateProfile(id, request);
    }

    @DeleteMapping("/api/students/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        studentService.archive(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/api/students/{id}/academics")
    public AcademicsDto getAcademics(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        StudentResponse s = studentService.getById(id);
        enforceSelfOrAdminOrRecruiter(jwt, s.authUserId());
        return s.academics();
    }

    @PutMapping("/api/students/{id}/academics")
    public StudentResponse updateAcademics(@PathVariable Long id, @Valid @RequestBody AcademicsUpdateRequest request, @AuthenticationPrincipal Jwt jwt) {
        StudentResponse s = studentService.getById(id);
        enforceSelfOrAdmin(jwt, s.authUserId());
        return studentService.updateAcademics(id, request);
    }

    @PutMapping("/api/students/{id}/verify")
    @PreAuthorize("hasRole('ADMIN')")
    public StudentResponse verify(@PathVariable Long id, @Valid @RequestBody VerifyRequest request, @AuthenticationPrincipal Jwt jwt) {
        return studentService.verifyAcademics(id, request.status(), jwt.getClaimAsString("email"));
    }

    @PostMapping(value = "/api/students/{id}/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> uploadResume(@PathVariable Long id, @RequestParam("file") MultipartFile file, @AuthenticationPrincipal Jwt jwt) {
        StudentResponse s = studentService.getById(id);
        enforceSelfOrAdmin(jwt, s.authUserId());
        String ref = studentService.uploadResume(id, file);
        return Map.of("resumeReference", ref, "fileName", file.getOriginalFilename() == null ? "resume.pdf" : file.getOriginalFilename());
    }

    @GetMapping("/api/students/{id}/resume")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) throws Exception {
        StudentResponse s = studentService.getById(id);
        enforceSelfOrAdminOrRecruiter(jwt, s.authUserId());
        Path path = studentService.getResumePath(id);
        Resource resource = new UrlResource(path.toUri());
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + (s.resumeName() == null ? "resume.pdf" : s.resumeName()) + "\"")
                .body(resource);
    }

    // Internal service-to-service endpoints (protected by X-Internal-Secret)
    @PostMapping("/internal/students")
    public ResponseEntity<StudentResponse> internalCreate(
            @RequestHeader(value = "X-Internal-Secret", required = false) String secret,
            @RequestBody StudentCreateRequest request
    ) {
        assertInternal(secret);
        return ResponseEntity.status(HttpStatus.CREATED).body(studentService.create(request));
    }

    @GetMapping("/internal/students/{id}")
    public StudentResponse internalGetById(
            @RequestHeader(value = "X-Internal-Secret", required = false) String secret,
            @PathVariable Long id
    ) {
        assertInternal(secret);
        return studentService.getById(id);
    }

    @GetMapping("/internal/students")
    public List<StudentResponse> internalListAll(
            @RequestHeader(value = "X-Internal-Secret", required = false) String secret
    ) {
        assertInternal(secret);
        return studentService.findAllActive();
    }

    private void assertInternal(String secret) {
        if (!internalSecret.equals(secret)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Forbidden internal endpoint.");
        }
    }

    private void enforceSelfOrAdmin(Jwt jwt, Long ownerAuthUserId) {
        String role = jwt.getClaimAsString("role");
        Long userId = Long.parseLong(jwt.getSubject());
        if (!"ADMIN".equalsIgnoreCase(role) && !userId.equals(ownerAuthUserId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You may only update your own student profile.");
        }
    }

    private void enforceSelfOrAdminOrRecruiter(Jwt jwt, Long ownerAuthUserId) {
        String role = jwt.getClaimAsString("role");
        Long userId = Long.parseLong(jwt.getSubject());
        if (!"ADMIN".equalsIgnoreCase(role) && !"RECRUITER".equalsIgnoreCase(role) && !userId.equals(ownerAuthUserId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Unauthorized student profile access.");
        }
    }
}
