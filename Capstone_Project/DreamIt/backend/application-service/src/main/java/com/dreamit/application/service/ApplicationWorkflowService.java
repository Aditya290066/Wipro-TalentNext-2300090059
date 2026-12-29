package com.dreamit.application.service;

import com.dreamit.application.client.EligibilityClient;
import com.dreamit.application.client.PlacementClient;
import com.dreamit.application.client.StudentClient;
import com.dreamit.application.entity.*;
import com.dreamit.application.repository.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.*;

@Service
public class ApplicationWorkflowService {

    private final ApplicationRepository appRepo;
    private final ApplicationStatusHistoryRepository historyRepo;
    private final TestResultRepository testRepo;
    private final InterviewRepository interviewRepo;
    private final SelectionResultRepository selectionRepo;
    private final OutboxEventRepository outboxRepo;
    private final PlacementClient placementClient;
    private final EligibilityClient eligibilityClient;
    private final StudentClient studentClient;
    private final ObjectMapper objectMapper;
    private final String internalSecret;

    public ApplicationWorkflowService(
            ApplicationRepository appRepo,
            ApplicationStatusHistoryRepository historyRepo,
            TestResultRepository testRepo,
            InterviewRepository interviewRepo,
            SelectionResultRepository selectionRepo,
            OutboxEventRepository outboxRepo,
            PlacementClient placementClient,
            EligibilityClient eligibilityClient,
            StudentClient studentClient,
            ObjectMapper objectMapper,
            @Value("${dreamit.internal-secret}") String internalSecret
    ) {
        this.appRepo = appRepo;
        this.historyRepo = historyRepo;
        this.testRepo = testRepo;
        this.interviewRepo = interviewRepo;
        this.selectionRepo = selectionRepo;
        this.outboxRepo = outboxRepo;
        this.placementClient = placementClient;
        this.eligibilityClient = eligibilityClient;
        this.studentClient = studentClient;
        this.objectMapper = objectMapper;
        this.internalSecret = internalSecret;
    }

    @CircuitBreaker(name = "placementCB", fallbackMethod = "placementFallback")
    public Map<String, Object> fetchDrive(Long driveId) {
        return placementClient.getDrive(internalSecret, driveId);
    }

    @SuppressWarnings("unused")
    private Map<String, Object> placementFallback(Long driveId, Throwable ex) {
        throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "PlacementService is temporarily unavailable. Please retry shortly.");
    }

    @CircuitBreaker(name = "eligibilityCB", fallbackMethod = "eligibilityFallback")
    public Map<String, Object> checkEligibility(Long studentId, Long driveId) {
        return eligibilityClient.checkEligibility(internalSecret, studentId, driveId);
    }

    @SuppressWarnings("unused")
    private Map<String, Object> eligibilityFallback(Long studentId, Long driveId, Throwable ex) {
        throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "EligibilityService is temporarily unavailable. Application cannot be accepted without eligibility verification.");
    }

    @Transactional
    public Application submitApplication(Long studentId, Long authUserId, Long driveId) {
        if (appRepo.findByStudentIdAndDriveId(studentId, driveId).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You have already applied to this placement drive.");
        }

        Map<String, Object> drive = fetchDrive(driveId);
        String status = String.valueOf(drive.getOrDefault("status", ""));
        if (!"ACTIVE".equalsIgnoreCase(status)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Placement drive is not open for applications.");
        }

        LocalDate today = LocalDate.now();
        LocalDate start = LocalDate.parse(String.valueOf(drive.get("registrationStartDate")));
        LocalDate deadline = LocalDate.parse(String.valueOf(drive.get("applicationDeadline")));
        if (today.isBefore(start)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Registration for this drive has not opened yet.");
        }
        if (today.isAfter(deadline)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Application deadline has passed.");
        }

        Map<String, Object> elig = checkEligibility(studentId, driveId);
        if (!Boolean.TRUE.equals(elig.get("eligible"))) {
            throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "Student does not meet eligibility criteria: " + elig.get("reasons"));
        }

        Map<String, Object> stu = studentClient.getStudent(internalSecret, studentId);

        Application app = new Application();
        app.setStudentId(studentId);
        app.setAuthUserId(authUserId);
        app.setStudentName(String.valueOf(stu.getOrDefault("fullName", "")));
        app.setDepartment(String.valueOf(stu.getOrDefault("department", "")));
        app.setDriveId(driveId);
        app.setCompanyId(((Number) drive.get("companyId")).longValue());
        app.setCompanyName(String.valueOf(drive.getOrDefault("companyName", "")));
        app.setDriveTitle(String.valueOf(drive.getOrDefault("jobTitle", "")));
        app.setApplicationDate(today);
        app.setCurrentStatus("APPLIED");
        app.setLatestUpdate("Application submitted successfully.");
        app = appRepo.save(app);

        recordHistory(app.getId(), null, "APPLIED", String.valueOf(authUserId), "Application submitted.");
        enqueueEvent("application-submitted", "APPLICATION_SUBMITTED", Map.of(
                "recipientUserId", authUserId,
                "applicationId", app.getId(),
                "studentId", studentId,
                "driveId", driveId,
                "companyId", app.getCompanyId(),
                "title", "Application Confirmed — " + app.getCompanyName(),
                "message", "Your application for " + app.getDriveTitle() + " has been submitted."
        ));
        return app;
    }

    @Transactional
    public Application updateStatus(Long appId, String nextStatus, String remarks, String actor) {
        Application app = appRepo.findById(appId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found."));
        String prev = app.getCurrentStatus();
        String normalized = nextStatus.trim().toUpperCase().replace(' ', '_');
        app.setCurrentStatus(normalized);
        app.setLatestUpdate(remarks == null || remarks.isBlank() ? "Status updated to " + normalized : remarks);
        app = appRepo.save(app);

        recordHistory(app.getId(), prev, normalized, actor, app.getLatestUpdate());
        enqueueEvent("application-status-updated", "APPLICATION_STATUS_UPDATED", Map.of(
                "recipientUserId", app.getAuthUserId(),
                "applicationId", app.getId(),
                "driveId", app.getDriveId(),
                "title", "Application Update — " + app.getCompanyName(),
                "message", "Your status for " + app.getDriveTitle() + " is now " + normalized + "."
        ));
        return app;
    }

    @Transactional
    public TestResult publishTestResult(Long applicationId, String testType, LocalDate testDate, BigDecimal score, BigDecimal maxMarks, BigDecimal qualifyingMarks, String feedback) {
        if (score.compareTo(BigDecimal.ZERO) < 0 || maxMarks.compareTo(BigDecimal.ZERO) <= 0 || score.compareTo(maxMarks) > 0 || qualifyingMarks.compareTo(maxMarks) > 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid score, maximum marks, or qualifying marks.");
        }
        Application app = appRepo.findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found."));
        boolean qualified = score.compareTo(qualifyingMarks) >= 0;

        TestResult tr = new TestResult();
        tr.setApplicationId(app.getId());
        tr.setStudentId(app.getStudentId());
        tr.setDriveId(app.getDriveId());
        tr.setCompanyId(app.getCompanyId());
        tr.setTestType(testType);
        tr.setTestDate(testDate);
        tr.setScore(score);
        tr.setMaximumMarks(maxMarks);
        tr.setQualifyingMarks(qualifyingMarks);
        tr.setQualificationStatus(qualified ? "QUALIFIED" : "NOT_QUALIFIED");
        tr.setFeedback(feedback);
        tr.setPublished(true);
        tr = testRepo.save(tr);

        enqueueEvent("test-result-published", "TEST_RESULT_PUBLISHED", Map.of(
                "recipientUserId", app.getAuthUserId(),
                "applicationId", app.getId(),
                "title", "Test Result Published — " + app.getCompanyName(),
                "message", testType + ": " + score + "/" + maxMarks + " (" + tr.getQualificationStatus() + ")."
        ));
        return tr;
    }

    @Transactional
    public Interview scheduleInterview(Long applicationId, String round, String type, String mode, Instant scheduledAt, String venue, String meetingLink, String instructions) {
        if ("Online".equalsIgnoreCase(mode) && (meetingLink == null || meetingLink.isBlank())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Meeting link is required for online interviews.");
        }
        if ("Offline".equalsIgnoreCase(mode) && (venue == null || venue.isBlank())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Venue is required for offline interviews.");
        }
        Application app = appRepo.findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found."));
        Interview iv = new Interview();
        iv.setApplicationId(app.getId());
        iv.setStudentId(app.getStudentId());
        iv.setDriveId(app.getDriveId());
        iv.setCompanyId(app.getCompanyId());
        iv.setInterviewRound(round);
        iv.setInterviewType(type);
        iv.setInterviewMode(mode);
        iv.setScheduledAt(scheduledAt);
        iv.setVenue(venue);
        iv.setMeetingLink(meetingLink);
        iv.setInstructions(instructions);
        iv.setStatus("SCHEDULED");
        iv = interviewRepo.save(iv);

        app.setCurrentStatus("INTERVIEW_SCHEDULED");
        app.setLatestUpdate(round + " scheduled.");
        appRepo.save(app);

        enqueueEvent("interview-scheduled", "INTERVIEW_SCHEDULED", Map.of(
                "recipientUserId", app.getAuthUserId(),
                "applicationId", app.getId(),
                "title", "Interview Scheduled — " + app.getCompanyName(),
                "message", round + " (" + mode + ") scheduled for " + scheduledAt + "."
        ));
        return iv;
    }

    @Transactional
    public SelectionResult publishSelection(Long applicationId, String outcome, BigDecimal packageLpa, String offerStatus, LocalDate date, String feedback) {
        Application app = appRepo.findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found."));
        SelectionResult sr = selectionRepo.findByApplicationId(applicationId).orElseGet(SelectionResult::new);
        sr.setApplicationId(app.getId());
        sr.setStudentId(app.getStudentId());
        sr.setDepartment(app.getDepartment());
        sr.setDriveId(app.getDriveId());
        sr.setCompanyId(app.getCompanyId());
        sr.setCompanyName(app.getCompanyName());
        sr.setSelectionStatus(outcome.toUpperCase());
        sr.setOfferedPackageLpa("SELECTED".equalsIgnoreCase(outcome) ? packageLpa : BigDecimal.ZERO);
        sr.setOfferStatus(offerStatus == null ? "PENDING" : offerStatus.toUpperCase());
        sr.setSelectionDate(date == null ? LocalDate.now() : date);
        sr.setFeedback(feedback);
        sr.setPublished(true);
        sr = selectionRepo.save(sr);

        String prev = app.getCurrentStatus();
        app.setCurrentStatus(sr.getSelectionStatus());
        app.setLatestUpdate("SELECTED".equalsIgnoreCase(outcome) ? "Selected with package " + sr.getOfferedPackageLpa() + " LPA." : "Not selected.");
        appRepo.save(app);
        recordHistory(app.getId(), prev, sr.getSelectionStatus(), "RECRUITER", app.getLatestUpdate());

        enqueueEvent("selection-updated", "SELECTION_UPDATED", Map.of(
                "recipientUserId", app.getAuthUserId(),
                "applicationId", app.getId(),
                "title", "Selection Result — " + app.getCompanyName(),
                "message", "SELECTED".equalsIgnoreCase(outcome)
                        ? "Congratulations! You were selected for " + app.getDriveTitle() + " (" + sr.getOfferedPackageLpa() + " LPA)."
                        : "Final result published for " + app.getDriveTitle() + ": Rejected."
        ));
        return sr;
    }

    private void recordHistory(Long appId, String prev, String next, String by, String remarks) {
        ApplicationStatusHistory h = new ApplicationStatusHistory();
        h.setApplicationId(appId);
        h.setPreviousStatus(prev);
        h.setNewStatus(next);
        h.setChangedBy(by);
        h.setRemarks(remarks);
        historyRepo.save(h);
    }

    private void enqueueEvent(String topic, String eventType, Map<String, Object> payload) {
        try {
            String eventId = UUID.randomUUID().toString();
            Map<String, Object> envelope = Map.of(
                    "eventId", eventId,
                    "eventType", eventType,
                    "eventVersion", 1,
                    "occurredAt", Instant.now().toString(),
                    "payload", payload
            );
            OutboxEvent outbox = new OutboxEvent();
            outbox.setEventId(eventId);
            outbox.setTopic(topic);
            outbox.setEventType(eventType);
            outbox.setPayloadJson(objectMapper.writeValueAsString(envelope));
            outboxRepo.save(outbox);
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to enqueue outbox event", ex);
        }
    }
}
