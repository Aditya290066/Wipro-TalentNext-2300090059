package com.dreamit.application.controller;

import com.dreamit.application.entity.*;
import com.dreamit.application.repository.*;
import com.dreamit.application.service.ApplicationWorkflowService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationWorkflowService workflow;
    private final ApplicationRepository appRepo;
    private final ApplicationStatusHistoryRepository historyRepo;
    private final TestResultRepository testRepo;
    private final InterviewRepository interviewRepo;
    private final SelectionResultRepository selectionRepo;

    public ApplicationController(
            ApplicationWorkflowService workflow,
            ApplicationRepository appRepo,
            ApplicationStatusHistoryRepository historyRepo,
            TestResultRepository testRepo,
            InterviewRepository interviewRepo,
            SelectionResultRepository selectionRepo
    ) {
        this.workflow = workflow;
        this.appRepo = appRepo;
        this.historyRepo = historyRepo;
        this.testRepo = testRepo;
        this.interviewRepo = interviewRepo;
        this.selectionRepo = selectionRepo;
    }

    public record ApplyRequest(@NotNull Long studentId, @NotNull Long driveId) {}
    public record StatusRequest(@NotBlank String status, String note) {}
    public record TestRequest(@NotNull Long applicationId, @NotBlank String testType, @NotNull LocalDate testDate, @NotNull BigDecimal score, @NotNull BigDecimal maxMarks, @NotNull BigDecimal qualifyingMarks, String feedback) {}
    public record InterviewRequest(@NotNull Long applicationId, @NotBlank String roundName, @NotBlank String interviewType, @NotBlank String mode, @NotNull Instant scheduledAt, String venue, String meetingLink, String instructions) {}
    public record SelectionRequest(@NotNull Long applicationId, @NotBlank String outcome, BigDecimal packageLpa, String offerStatus, LocalDate selectionDate, String feedback) {}

    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Application> apply(@Valid @RequestBody ApplyRequest req, @AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(workflow.submitApplication(req.studentId(), Long.parseLong(jwt.getSubject()), req.driveId()));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<Application> list(@AuthenticationPrincipal Jwt jwt) {
        if ("RECRUITER".equalsIgnoreCase(jwt.getClaimAsString("role"))) {
            Object cid = jwt.getClaim("companyId");
            if (cid instanceof Number n) return appRepo.findByCompanyId(n.longValue());
            return List.of();
        }
        return appRepo.findAll();
    }

    @GetMapping("/student/{studentId}")
    public List<Application> byStudent(@PathVariable Long studentId) {
        return appRepo.findByStudentId(studentId);
    }

    @GetMapping("/drive/{driveId}")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<Application> byDrive(@PathVariable Long driveId) {
        return appRepo.findByDriveId(driveId);
    }

    @GetMapping("/{id}/history")
    public List<ApplicationStatusHistory> history(@PathVariable Long id) {
        return historyRepo.findByApplicationIdOrderByChangedAtAsc(id);
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public Application updateStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest req, @AuthenticationPrincipal Jwt jwt) {
        return workflow.updateStatus(id, req.status(), req.note(), jwt.getClaimAsString("email"));
    }

    @PutMapping("/{id}/withdraw")
    @PreAuthorize("hasRole('STUDENT')")
    public Application withdraw(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        Application app = appRepo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found."));
        if (!app.getAuthUserId().equals(Long.parseLong(jwt.getSubject()))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You may only withdraw your own application.");
        }
        return workflow.updateStatus(id, "WITHDRAWN", "Withdrawn by student.", jwt.getClaimAsString("email"));
    }

    @GetMapping("/test-results")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<TestResult> allTests() { return testRepo.findAll(); }

    @GetMapping("/test-results/student/{studentId}")
    public List<TestResult> studentTests(@PathVariable Long studentId) { return testRepo.findByStudentIdAndPublishedTrue(studentId); }

    @PostMapping("/test-results")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public ResponseEntity<TestResult> createTest(@Valid @RequestBody TestRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                workflow.publishTestResult(req.applicationId(), req.testType(), req.testDate(), req.score(), req.maxMarks(), req.qualifyingMarks(), req.feedback())
        );
    }

    @GetMapping("/interviews")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<Interview> allInterviews() { return interviewRepo.findAll(); }

    @GetMapping("/interviews/student/{studentId}")
    public List<Interview> studentInterviews(@PathVariable Long studentId) { return interviewRepo.findByStudentId(studentId); }

    @PostMapping("/interviews")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public ResponseEntity<Interview> schedule(@Valid @RequestBody InterviewRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                workflow.scheduleInterview(req.applicationId(), req.roundName(), req.interviewType(), req.mode(), req.scheduledAt(), req.venue(), req.meetingLink(), req.instructions())
        );
    }

    @PutMapping("/interviews/{id}/complete")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public Interview complete(@PathVariable Long id) {
        Interview iv = interviewRepo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Interview not found."));
        iv.setStatus("COMPLETED");
        return interviewRepo.save(iv);
    }

    @GetMapping("/selection-results")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public List<SelectionResult> allSelections() { return selectionRepo.findAll(); }

    @GetMapping("/selection-results/student/{studentId}")
    public List<SelectionResult> studentSelections(@PathVariable Long studentId) { return selectionRepo.findByStudentIdAndPublishedTrue(studentId); }

    @PostMapping("/selection-results")
    @PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    public ResponseEntity<SelectionResult> publishSelection(@Valid @RequestBody SelectionRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                workflow.publishSelection(req.applicationId(), req.outcome(), req.packageLpa(), req.offerStatus(), req.selectionDate(), req.feedback())
        );
    }
}
