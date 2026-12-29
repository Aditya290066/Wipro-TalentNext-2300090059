import { describe, it, expect, beforeEach } from 'vitest';
import { evaluateEligibility, canApplyToDrive } from '../utils/eligibility';
import { computePlacementAnalytics } from '../utils/analytics';
import {
  validateAcademics,
  validateInterviewForm,
  validateLoginForm,
  validateTestResult,
} from '../utils/validation';
import { mockApi } from '../mocks/mockApi';
import { resetMockStore, loadStore } from '../mocks/mockStore';
import { daysFromToday } from '../utils/formatters';

describe('Eligibility evaluation', () => {
  const baseDrive = {
    id: 'drv-test',
    status: 'Open',
    registrationStartDate: daysFromToday(-5),
    applicationDeadline: daysFromToday(5),
    eligibility: {
      minCgpa: 7.0,
      minTenthPercentage: 60,
      minTwelfthPercentage: 60,
      maxActiveBacklogs: 0,
      eligibleDepartments: ['CSE', 'IT'],
      eligibleGraduationYears: [2026],
      requiredSkills: [],
      requireAcademicVerification: true,
    },
  };

  const makeStudent = (overrides = {}) => {
    const { academics: acadOverrides, ...rest } = overrides;
    return {
      id: 'stu-test',
      department: 'CSE',
      graduationYear: 2026,
      technicalSkills: ['Java', 'React'],
      ...rest,
      academics: {
        cgpa: 9.02,
        tenthPercentage: 90,
        twelfthPercentage: 88,
        activeBacklogs: 0,
        verificationStatus: 'Verified',
        ...(acadOverrides || {}),
      },
    };
  };

  it('marks Student A (9.02 CGPA, 0 backlogs) as eligible', () => {
    const res = evaluateEligibility(makeStudent(), baseDrive);
    expect(res.eligible).toBe(true);
    expect(res.reasons).toHaveLength(0);
  });

  it('marks Student B (6.5 CGPA) as ineligible with clear reason', () => {
    const stu = makeStudent({ academics: { cgpa: 6.5 } });
    const res = evaluateEligibility(stu, baseDrive);
    expect(res.eligible).toBe(false);
    expect(res.reasons.some((r) => r.includes('6.50'))).toBe(true);
  });

  it('handles minimum CGPA boundary of exactly 7.0 as eligible', () => {
    const stu = makeStudent({ academics: { cgpa: 7.0 } });
    const res = evaluateEligibility(stu, baseDrive);
    expect(res.eligible).toBe(true);
  });

  it('rejects students from ineligible departments', () => {
    const stu = makeStudent({ department: 'EEE' });
    const res = evaluateEligibility(stu, baseDrive);
    expect(res.eligible).toBe(false);
    expect(res.reasons.some((r) => r.includes('Department'))).toBe(true);
  });

  it('rejects students with active backlogs exceeding maximum', () => {
    const stu = makeStudent({ academics: { activeBacklogs: 1 } });
    const res = evaluateEligibility(stu, baseDrive);
    expect(res.eligible).toBe(false);
    expect(res.reasons.some((r) => r.includes('backlog'))).toBe(true);
  });

  it('prevents duplicate applications', () => {
    const stu = makeStudent();
    const res = canApplyToDrive({
      student: stu,
      drive: baseDrive,
      existingApplications: [{ studentId: stu.id, driveId: baseDrive.id, status: 'Applied' }],
    });
    expect(res.allowed).toBe(false);
    expect(res.alreadyApplied).toBe(true);
  });

  it('prevents applying after application deadline', () => {
    const closedDeadlineDrive = {
      ...baseDrive,
      applicationDeadline: daysFromToday(-2),
    };
    const res = canApplyToDrive({ student: makeStudent(), drive: closedDeadlineDrive });
    expect(res.allowed).toBe(false);
    expect(res.reasons.some((r) => r.includes('deadline'))).toBe(true);
  });
});

describe('Validation helpers', () => {
  it('validates login email and password', () => {
    expect(validateLoginForm({ email: 'bad', password: '123' })).toEqual({
      email: 'Enter a valid email address.',
      password: 'Password must be at least 6 characters.',
    });
    expect(validateLoginForm({ email: 'student@dreamit.com', password: 'Student@123' })).toEqual({});
  });

  it('validates academic bounds and non-negative integer backlogs', () => {
    const errs = validateAcademics({
      tenthBoard: 'CBSE',
      tenthPercentage: 105,
      twelfthBoard: 'CBSE',
      twelfthPercentage: 80,
      cgpa: 11,
      activeBacklogs: -1,
      clearedBacklogs: 0,
    });
    expect(errs.tenthPercentage).toBeTruthy();
    expect(errs.cgpa).toBeTruthy();
    expect(errs.activeBacklogs).toBeTruthy();
  });

  it('validates test scores cannot exceed max marks', () => {
    const errs = validateTestResult({
      applicationId: 'app-1',
      testType: 'Aptitude Test',
      testDate: daysFromToday(0),
      score: 120,
      maxMarks: 100,
      qualifyingMarks: 60,
    });
    expect(errs.score).toBeTruthy();
  });

  it('requires meeting link for online interviews', () => {
    const errs = validateInterviewForm({
      applicationId: 'app-1',
      roundName: 'Tech 1',
      date: daysFromToday(2),
      time: '10:00',
      mode: 'Online',
      meetingLink: '',
    });
    expect(errs.meetingLink).toBeTruthy();
  });
});

describe('Analytics calculations', () => {
  it('handles empty datasets without division-by-zero errors', () => {
    const res = computePlacementAnalytics({});
    expect(res.overview.placementPercentage).toBe(0);
    expect(res.overview.averagePackage).toBe(0);
    expect(res.overview.medianPackage).toBe(0);
  });

  it('calculates placement percentage from unique placed students rather than total offers', () => {
    const students = [
      { id: 's1', department: 'CSE', graduationYear: 2026, academics: { cgpa: 9.0, verificationStatus: 'Verified' } },
      { id: 's2', department: 'CSE', graduationYear: 2026, academics: { cgpa: 8.0, verificationStatus: 'Verified' } },
    ];
    const selectionResults = [
      { id: 'r1', studentId: 's1', companyId: 'c1', outcome: 'Selected', packageLpa: 20, published: true, selectionDate: daysFromToday(-1) },
      { id: 'r2', studentId: 's1', companyId: 'c2', outcome: 'Selected', packageLpa: 12, published: true, selectionDate: daysFromToday(-1) },
    ];
    const res = computePlacementAnalytics({ students, selectionResults });
    expect(res.overview.totalOffers).toBe(2);
    expect(res.overview.placedStudents).toBe(1);
    expect(res.overview.placementPercentage).toBe(50);
  });
});

describe('Mock API & LocalStorage workflow persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetMockStore();
  });

  it('blocks recruiter from creating drives for another company', async () => {
    const recruiter = { role: 'recruiter', companyId: 'comp-1' };
    await expect(
      mockApi.createDrive(
        {
          companyId: 'comp-2',
          title: 'Unauthorized Drive',
          description: 'Test',
          ctcLpa: 10,
          location: 'Remote',
          registrationStartDate: daysFromToday(0),
          applicationDeadline: daysFromToday(5),
          driveDate: daysFromToday(10),
        },
        recruiter
      )
    ).rejects.toThrow(/own company/i);
  });

  it('persists test results, interview notifications, and selection updates to store', async () => {
    const app = (await mockApi.getApplications()).find((a) => a.studentId === 'stu-1' && a.driveId === 'drv-1');
    expect(app).toBeTruthy();

    await mockApi.saveTestResult(
      {
        applicationId: app.id,
        testType: 'Technical Test',
        testDate: daysFromToday(0),
        score: 95,
        maxMarks: 100,
        qualifyingMarks: 70,
        feedback: 'Top score',
      },
      { role: 'recruiter', companyId: 'comp-1' }
    );

    await mockApi.saveInterview(
      {
        applicationId: app.id,
        roundName: 'Final Tech Round',
        interviewType: 'Technical Interview',
        date: daysFromToday(3),
        time: '11:00',
        mode: 'Online',
        meetingLink: 'https://meet.example/final',
      },
      { role: 'recruiter', companyId: 'comp-1' }
    );

    await mockApi.saveSelectionResult(
      {
        applicationId: app.id,
        outcome: 'Selected',
        packageLpa: 25,
        feedback: 'Welcome aboard',
      },
      { role: 'recruiter', companyId: 'comp-1' }
    );

    const reloaded = loadStore();
    const updatedStudent = reloaded.students.find((s) => s.id === 'stu-1');
    const updatedApp = reloaded.applications.find((a) => a.id === app.id);
    const interviewNotif = reloaded.notifications.find(
      (n) => n.recipientId === 'stu-1' && n.title.includes('Interview Scheduled')
    );

    expect(updatedApp.status).toBe('Selected');
    expect(updatedStudent.placementStatus).toBe('Placed');
    expect(interviewNotif).toBeTruthy();
  });
});
