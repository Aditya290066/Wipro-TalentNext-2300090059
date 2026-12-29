import { canApplyToDrive, evaluateEligibility } from '../utils/eligibility';
import { computePlacementAnalytics } from '../utils/analytics';
import {
  clearDemoSession,
  generateId,
  getStore,
  loadDemoSession,
  resetMockStore,
  saveDemoSession,
  updateStore,
} from './mockStore';

/**
 * Simulated asynchronous API layer for DreamIT.
 * Public demo password verification happens strictly in-memory for capstone demonstration.
 * No plaintext passwords are persisted in LocalStorage.
 */
const DEMO_PASSWORDS = {
  'student@dreamit.com': 'Student@123',
  'ineligible@dreamit.com': 'Student@123',
  'admin@dreamit.com': 'Admin@123',
  'recruiter@dreamit.com': 'Recruiter@123',
};

// Runtime-only map for newly registered demo accounts during the browser session.
const runtimeCredentials = new Map();

function delay(ms = 120) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createApiError(status, message) {
  const err = new Error(message);
  err.status = status;
  err.response = { status, data: { message } };
  return err;
}

function syncStudentPlacementStatus(draft, studentId) {
  const hasSelected = draft.selectionResults.some(
    (sr) => sr.studentId === studentId && sr.outcome === 'Selected' && sr.published
  );
  const stu = draft.students.find((s) => s.id === studentId);
  if (stu) {
    stu.placementStatus = hasSelected ? 'Placed' : 'Unplaced';
  }
}

function addNotification(draft, { recipientRole, recipientId, title, message, type }) {
  draft.notifications.unshift({
    id: generateId('not'),
    recipientRole,
    recipientId,
    title,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString(),
  });
}

export const mockApi = {
  // ---- Auth ----
  async login({ email, password, remember = true }) {
    await delay(180);
    const normalized = String(email || '').trim().toLowerCase();
    const store = getStore();
    const user = store.users.find((u) => u.email.toLowerCase() === normalized);

    if (!user) {
      throw createApiError(401, 'Invalid email address or password.');
    }

    const expected =
      DEMO_PASSWORDS[normalized] || runtimeCredentials.get(normalized);
    if (expected && password !== expected) {
      throw createApiError(401, 'Invalid email address or password.');
    }
    if (!expected && password.length < 6) {
      throw createApiError(401, 'Invalid email address or password.');
    }

    if (user.role === 'recruiter') {
      const rec = store.recruiters.find((r) => r.id === user.recruiterId || r.email.toLowerCase() === normalized);
      if (rec?.approvalStatus === 'Pending') {
        throw createApiError(403, 'Your recruiter registration is pending approval by the Placement Officer.');
      }
      if (rec?.approvalStatus === 'Rejected') {
        throw createApiError(403, 'Your recruiter registration has been rejected. Contact the Placement Office.');
      }
      if (rec?.approvalStatus === 'Suspended') {
        throw createApiError(403, 'Your recruiter access is currently suspended.');
      }
      const enriched = {
        ...user,
        approvalStatus: rec?.approvalStatus || 'Approved',
        companyId: rec?.companyId || user.companyId,
        companyName: rec?.companyName || user.companyName,
      };
      saveDemoSession(enriched, remember);
      return { user: enriched, token: `demo-token-${enriched.id}` };
    }

    saveDemoSession(user, remember);
    return { user, token: `demo-token-${user.id}` };
  },

  async registerStudent(payload) {
    await delay(200);
    const normalized = String(payload.email || '').trim().toLowerCase();
    const store = getStore();
    if (store.users.some((u) => u.email.toLowerCase() === normalized)) {
      throw createApiError(409, 'An account with this email address already exists.');
    }
    if (store.students.some((s) => s.studentId.toLowerCase() === payload.studentId.trim().toLowerCase())) {
      throw createApiError(409, 'A student with this Student ID is already registered.');
    }

    const newId = generateId('stu');
    runtimeCredentials.set(normalized, payload.password);

    updateStore((draft) => {
      draft.students.unshift({
        id: newId,
        studentId: payload.studentId.trim().toUpperCase(),
        fullName: payload.fullName.trim(),
        email: normalized,
        phone: payload.phone.trim(),
        department: payload.department,
        specialization: payload.specialization || 'General',
        graduationYear: Number(payload.graduationYear),
        careerObjective: '',
        technicalSkills: [],
        softSkills: [],
        certifications: [],
        projects: [],
        internships: [],
        githubUrl: '',
        linkedinUrl: '',
        portfolioUrl: '',
        resumeName: '',
        resumeSize: '',
        resumePreviewUrl: null,
        academics: {
          tenthBoard: '',
          tenthPercentage: 0,
          twelfthBoard: '',
          twelfthPercentage: 0,
          cgpa: 0,
          semesterSgpa: [],
          activeBacklogs: 0,
          clearedBacklogs: 0,
          graduationYear: Number(payload.graduationYear),
          verificationStatus: 'Pending',
          verifiedAt: null,
        },
        placementStatus: 'Unplaced',
      });
      draft.users.push({
        id: newId,
        email: normalized,
        name: payload.fullName.trim(),
        role: 'student',
        studentId: newId,
      });
      addNotification(draft, {
        recipientRole: 'admin',
        recipientId: 'admin-1',
        title: 'New Student Registered',
        message: `${payload.fullName.trim()} (${payload.department}) registered on DreamIT.`,
        type: 'Registration',
      });
    });

    const user = { id: newId, email: normalized, name: payload.fullName.trim(), role: 'student', studentId: newId };
    saveDemoSession(user, true);
    return { user, token: `demo-token-${newId}` };
  },

  async registerRecruiter(payload) {
    await delay(200);
    const normalized = String(payload.email || '').trim().toLowerCase();
    const store = getStore();
    if (store.recruiters.some((r) => r.email.toLowerCase() === normalized)) {
      throw createApiError(409, 'A recruiter account with this email already exists.');
    }

    const recId = generateId('rec');
    runtimeCredentials.set(normalized, payload.password);

    updateStore((draft) => {
      let existingComp = draft.companies.find(
        (c) => c.name.toLowerCase() === payload.companyName.trim().toLowerCase()
      );
      if (!existingComp) {
        existingComp = {
          id: generateId('comp'),
          name: payload.companyName.trim(),
          initials: payload.companyName.trim().slice(0, 2).toUpperCase(),
          industry: 'Technology',
          website: payload.website || '',
          headquarters: 'India',
          description: 'Registered via DreamIT recruiter onboarding (pending review).',
          hrContact: payload.name.trim(),
          email: normalized,
          phone: payload.phone.trim(),
          status: 'Active',
        };
        draft.companies.push(existingComp);
      }
      draft.recruiters.unshift({
        id: recId,
        name: payload.name.trim(),
        email: normalized,
        companyId: existingComp.id,
        companyName: existingComp.name,
        designation: payload.designation.trim(),
        phone: payload.phone.trim(),
        website: payload.website || '',
        approvalStatus: 'Pending',
        registeredAt: new Date().toISOString().split('T')[0],
      });
      draft.users.push({
        id: recId,
        email: normalized,
        name: payload.name.trim(),
        role: 'recruiter',
        recruiterId: recId,
        companyId: existingComp.id,
        companyName: existingComp.name,
        approvalStatus: 'Pending',
      });
      addNotification(draft, {
        recipientRole: 'admin',
        recipientId: 'admin-1',
        title: 'Recruiter Approval Required',
        message: `${payload.name.trim()} from ${existingComp.name} submitted a recruiter registration.`,
        type: 'Approval',
      });
    });

    return {
      status: 'Pending',
      message: 'Registration submitted. Your account is pending approval from the Placement Officer.',
    };
  },

  async getCurrentUser() {
    return loadDemoSession();
  },

  async logout() {
    clearDemoSession();
    return { success: true };
  },

  // ---- Students ----
  async getStudents() {
    await delay(80);
    return structuredClone(getStore().students);
  },

  async getStudentById(id) {
    await delay(60);
    const stu = getStore().students.find((s) => s.id === id);
    if (!stu) throw createApiError(404, 'Student record not found.');
    return structuredClone(stu);
  },

  async createStudent(payload) {
    await delay(140);
    const store = getStore();
    if (store.students.some((s) => s.email.toLowerCase() === payload.email.toLowerCase())) {
      throw createApiError(409, 'A student with this email already exists.');
    }
    const id = generateId('stu');
    const created = {
      id,
      studentId: payload.studentId || `DIT2026${id.slice(-4).toUpperCase()}`,
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone || '',
      department: payload.department,
      specialization: payload.specialization || 'General',
      graduationYear: Number(payload.graduationYear || 2026),
      careerObjective: payload.careerObjective || '',
      technicalSkills: payload.technicalSkills || [],
      softSkills: payload.softSkills || [],
      certifications: payload.certifications || [],
      projects: payload.projects || [],
      internships: payload.internships || [],
      githubUrl: payload.githubUrl || '',
      linkedinUrl: payload.linkedinUrl || '',
      portfolioUrl: payload.portfolioUrl || '',
      resumeName: payload.resumeName || '',
      resumeSize: payload.resumeSize || '',
      resumePreviewUrl: null,
      academics: {
        tenthBoard: payload.tenthBoard || 'CBSE',
        tenthPercentage: Number(payload.tenthPercentage ?? 0),
        twelfthBoard: payload.twelfthBoard || 'CBSE',
        twelfthPercentage: Number(payload.twelfthPercentage ?? 0),
        cgpa: Number(payload.cgpa ?? 0),
        semesterSgpa: payload.semesterSgpa || [],
        activeBacklogs: Number(payload.activeBacklogs ?? 0),
        clearedBacklogs: Number(payload.clearedBacklogs ?? 0),
        graduationYear: Number(payload.graduationYear || 2026),
        verificationStatus: 'Pending',
        verifiedAt: null,
      },
      placementStatus: 'Unplaced',
    };
    updateStore((draft) => {
      draft.students.unshift(created);
    });
    return created;
  },

  async updateStudent(id, updates) {
    await delay(120);
    let result = null;
    updateStore((draft) => {
      const idx = draft.students.findIndex((s) => s.id === id);
      if (idx === -1) throw createApiError(404, 'Student not found.');
      draft.students[idx] = { ...draft.students[idx], ...updates, id };
      result = structuredClone(draft.students[idx]);
      // Keep denormalized application names fresh
      draft.applications.forEach((a) => {
        if (a.studentId === id) {
          a.studentName = result.fullName;
          a.department = result.department;
          a.cgpa = result.academics.cgpa;
        }
      });
    });
    return result;
  },

  async deleteStudent(id) {
    await delay(120);
    updateStore((draft) => {
      draft.students = draft.students.filter((s) => s.id !== id);
      draft.applications = draft.applications.filter((a) => a.studentId !== id);
      draft.testResults = draft.testResults.filter((t) => t.studentId !== id);
      draft.interviews = draft.interviews.filter((i) => i.studentId !== id);
      draft.selectionResults = draft.selectionResults.filter((r) => r.studentId !== id);
    });
    return { deleted: true, id };
  },

  async updateStudentAcademics(id, academics, { resetVerification = true } = {}) {
    await delay(120);
    let updated = null;
    updateStore((draft) => {
      const stu = draft.students.find((s) => s.id === id);
      if (!stu) throw createApiError(404, 'Student not found.');
      stu.academics = {
        ...stu.academics,
        ...academics,
        cgpa: Number(academics.cgpa),
        tenthPercentage: Number(academics.tenthPercentage),
        twelfthPercentage: Number(academics.twelfthPercentage),
        activeBacklogs: Number(academics.activeBacklogs),
        clearedBacklogs: Number(academics.clearedBacklogs),
        verificationStatus: resetVerification ? 'Pending' : stu.academics.verificationStatus,
      };
      draft.applications.forEach((a) => {
        if (a.studentId === id) a.cgpa = stu.academics.cgpa;
      });
      if (resetVerification) {
        addNotification(draft, {
          recipientRole: 'admin',
          recipientId: 'admin-1',
          title: 'Academic Record Updated',
          message: `${stu.fullName} updated academic details — marked Pending verification.`,
          type: 'Verification',
        });
      }
      updated = structuredClone(stu);
    });
    return updated;
  },

  async verifyStudentAcademics(id, status = 'Verified') {
    await delay(100);
    let updated = null;
    updateStore((draft) => {
      const stu = draft.students.find((s) => s.id === id);
      if (!stu) throw createApiError(404, 'Student not found.');
      stu.academics.verificationStatus = status;
      stu.academics.verifiedAt = status === 'Verified' ? new Date().toISOString().split('T')[0] : null;
      addNotification(draft, {
        recipientRole: 'student',
        recipientId: id,
        title: `Academic Records ${status}`,
        message: `Your academic records have been marked as ${status} by the Placement Officer.`,
        type: 'Verification',
      });
      updated = structuredClone(stu);
    });
    return updated;
  },

  // ---- Companies & Recruiters ----
  async getCompanies() {
    await delay(80);
    return structuredClone(getStore().companies);
  },

  async getRecruiters() {
    await delay(80);
    return structuredClone(getStore().recruiters);
  },

  async createCompany(payload) {
    await delay(120);
    const comp = {
      id: generateId('comp'),
      initials: payload.name.trim().slice(0, 2).toUpperCase(),
      status: 'Active',
      ...payload,
    };
    updateStore((draft) => {
      draft.companies.unshift(comp);
    });
    return comp;
  },

  async updateCompany(id, updates) {
    await delay(120);
    let updated = null;
    updateStore((draft) => {
      const idx = draft.companies.findIndex((c) => c.id === id);
      if (idx === -1) throw createApiError(404, 'Company not found.');
      draft.companies[idx] = {
        ...draft.companies[idx],
        ...updates,
        initials: (updates.name || draft.companies[idx].name).slice(0, 2).toUpperCase(),
        id,
      };
      updated = structuredClone(draft.companies[idx]);
    });
    return updated;
  },

  async deleteCompany(id) {
    await delay(120);
    const store = getStore();
    const hasActiveDrives = store.drives.some(
      (d) => d.companyId === id && ['Open', 'Upcoming'].includes(d.status)
    );
    if (hasActiveDrives) {
      throw createApiError(
        409,
        'Cannot delete a company with active or upcoming placement drives. Close or archive the drives first.'
      );
    }
    updateStore((draft) => {
      draft.companies = draft.companies.filter((c) => c.id !== id);
    });
    return { deleted: true, id };
  },

  async updateRecruiterApproval(recruiterId, approvalStatus) {
    await delay(120);
    let updated = null;
    updateStore((draft) => {
      const rec = draft.recruiters.find((r) => r.id === recruiterId);
      if (!rec) throw createApiError(404, 'Recruiter record not found.');
      rec.approvalStatus = approvalStatus;
      const usr = draft.users.find((u) => u.recruiterId === recruiterId || u.email.toLowerCase() === rec.email.toLowerCase());
      if (usr) usr.approvalStatus = approvalStatus;
      addNotification(draft, {
        recipientRole: 'recruiter',
        recipientId: rec.id,
        title: `Registration ${approvalStatus}`,
        message: `Your recruiter account for ${rec.companyName} is now ${approvalStatus}.`,
        type: 'Approval',
      });
      updated = structuredClone(rec);
    });
    return updated;
  },

  // ---- Placement Drives ----
  async getDrives() {
    await delay(80);
    return structuredClone(getStore().drives);
  },

  async createDrive(payload, actor) {
    await delay(140);
    const store = getStore();
    const company = store.companies.find((c) => c.id === payload.companyId);
    if (!company) throw createApiError(400, 'Selected company does not exist.');
    if (actor?.role === 'recruiter' && actor.companyId !== payload.companyId) {
      throw createApiError(403, 'Recruiters can only create placement drives for their own company.');
    }

    const drive = {
      id: generateId('drv'),
      companyId: company.id,
      companyName: company.name,
      companyInitials: company.initials,
      title: payload.title,
      description: payload.description,
      responsibilities: payload.responsibilities || '',
      ctcLpa: Number(payload.ctcLpa),
      location: payload.location,
      employmentType: payload.employmentType || 'Full-Time',
      requiredSkills: payload.requiredSkills || [],
      vacancies: Number(payload.vacancies || 1),
      registrationStartDate: payload.registrationStartDate,
      applicationDeadline: payload.applicationDeadline,
      driveDate: payload.driveDate,
      selectionRounds: payload.selectionRounds || ['Aptitude Test', 'Technical Interview', 'HR Interview'],
      status: payload.status || 'Open',
      eligibility: {
        minCgpa: Number(payload.eligibility?.minCgpa ?? payload.minCgpa ?? 0),
        minTenthPercentage: Number(payload.eligibility?.minTenthPercentage ?? payload.minTenthPercentage ?? 0),
        minTwelfthPercentage: Number(payload.eligibility?.minTwelfthPercentage ?? payload.minTwelfthPercentage ?? 0),
        maxActiveBacklogs: Number(payload.eligibility?.maxActiveBacklogs ?? payload.maxActiveBacklogs ?? 0),
        eligibleDepartments: payload.eligibility?.eligibleDepartments ?? payload.eligibleDepartments ?? [],
        eligibleGraduationYears: payload.eligibility?.eligibleGraduationYears ?? payload.eligibleGraduationYears ?? [2026],
        requiredSkills: payload.eligibility?.requiredSkills ?? payload.requiredRequiredSkills ?? [],
        requireAcademicVerification: Boolean(
          payload.eligibility?.requireAcademicVerification ?? payload.requireAcademicVerification ?? false
        ),
      },
    };

    updateStore((draft) => {
      draft.drives.unshift(drive);
      if (drive.status === 'Open') {
        draft.students.forEach((s) => {
          if (evaluateEligibility(s, drive).eligible) {
            addNotification(draft, {
              recipientRole: 'student',
              recipientId: s.id,
              title: `New Eligible Drive: ${company.name}`,
              message: `${drive.title} (${drive.ctcLpa} LPA) is open for applications.`,
              type: 'Drive',
            });
          }
        });
      }
    });
    return drive;
  },

  async updateDrive(id, updates, actor) {
    await delay(120);
    let updated = null;
    updateStore((draft) => {
      const idx = draft.drives.findIndex((d) => d.id === id);
      if (idx === -1) throw createApiError(404, 'Placement drive not found.');
      const existing = draft.drives[idx];
      if (actor?.role === 'recruiter' && existing.companyId !== actor.companyId) {
        throw createApiError(403, 'Recruiters can only edit their own company placement drives.');
      }
      draft.drives[idx] = {
        ...existing,
        ...updates,
        eligibility: updates.eligibility
          ? { ...existing.eligibility, ...updates.eligibility }
          : existing.eligibility,
        id,
      };
      updated = structuredClone(draft.drives[idx]);
    });
    return updated;
  },

  async updateDriveEligibility(driveId, criteria, actor) {
    return this.updateDrive(driveId, { eligibility: criteria }, actor);
  },

  // ---- Applications ----
  async getApplications() {
    await delay(80);
    return structuredClone(getStore().applications);
  },

  async applyToDrive({ studentId, driveId }) {
    await delay(160);
    const store = getStore();
    const student = store.students.find((s) => s.id === studentId);
    const drive = store.drives.find((d) => d.id === driveId);
    if (!student) throw createApiError(404, 'Student record not found.');
    if (!drive) throw createApiError(404, 'Placement drive not found.');

    const check = canApplyToDrive({
      student,
      drive,
      existingApplications: store.applications,
    });
    if (!check.allowed) {
      throw createApiError(check.alreadyApplied ? 409 : 400, check.reasons[0]);
    }

    const today = new Date().toISOString().split('T')[0];
    const application = {
      id: generateId('app'),
      studentId: student.id,
      studentName: student.fullName,
      studentRoll: student.studentId,
      department: student.department,
      cgpa: student.academics.cgpa,
      driveId: drive.id,
      driveTitle: drive.title,
      companyId: drive.companyId,
      companyName: drive.companyName,
      appliedDate: today,
      status: 'Applied',
      latestUpdate: 'Application submitted successfully.',
      nextRound: drive.selectionRounds[0] || 'Screening',
      history: [
        { status: 'Applied', date: today, note: 'Application submitted via DreamIT portal.' },
      ],
    };

    updateStore((draft) => {
      draft.applications.unshift(application);
      addNotification(draft, {
        recipientRole: 'student',
        recipientId: student.id,
        title: `Application Confirmed — ${drive.companyName}`,
        message: `You successfully applied for ${drive.title}.`,
        type: 'Application',
      });
      const rec = draft.recruiters.find((r) => r.companyId === drive.companyId);
      if (rec) {
        addNotification(draft, {
          recipientRole: 'recruiter',
          recipientId: rec.id,
          title: 'New Application Received',
          message: `${student.fullName} (${student.department}, ${student.academics.cgpa.toFixed(2)} CGPA) applied to ${drive.title}.`,
          type: 'Application',
        });
      }
    });
    return application;
  },

  async updateApplicationStatus(applicationId, status, note = '', actor) {
    await delay(120);
    let updated = null;
    updateStore((draft) => {
      const app = draft.applications.find((a) => a.id === applicationId);
      if (!app) throw createApiError(404, 'Application not found.');
      if (actor?.role === 'recruiter' && app.companyId !== actor.companyId) {
        throw createApiError(403, 'Recruiters can only update applications for their own company.');
      }
      const today = new Date().toISOString().split('T')[0];
      app.status = status;
      app.latestUpdate = note || `Status updated to ${status}.`;
      app.nextRound =
        status === 'Selected'
          ? 'Offer Issued'
          : status === 'Rejected'
            ? 'Process Ended'
            : status === 'Withdrawn'
              ? 'Withdrawn'
              : status === 'Interview Scheduled'
                ? 'Interview Round'
                : status;
      app.history.push({ status, date: today, note: app.latestUpdate });
      addNotification(draft, {
        recipientRole: 'student',
        recipientId: app.studentId,
        title: `Application Update — ${app.companyName}`,
        message: `Your application status for ${app.driveTitle} is now ${status}.`,
        type: status === 'Shortlisted' ? 'Shortlist' : 'Application',
      });
      updated = structuredClone(app);
    });
    return updated;
  },

  async withdrawApplication(applicationId, studentId) {
    await delay(120);
    let updated = null;
    updateStore((draft) => {
      const app = draft.applications.find((a) => a.id === applicationId);
      if (!app) throw createApiError(404, 'Application not found.');
      if (app.studentId !== studentId) {
        throw createApiError(403, 'You can only withdraw your own application.');
      }
      if (['Selected', 'Rejected', 'Withdrawn'].includes(app.status)) {
        throw createApiError(400, `Cannot withdraw an application that is already ${app.status}.`);
      }
      app.status = 'Withdrawn';
      app.latestUpdate = 'Withdrawn by student.';
      app.nextRound = 'Withdrawn';
      app.history.push({
        status: 'Withdrawn',
        date: new Date().toISOString().split('T')[0],
        note: 'Withdrawn by student.',
      });
      updated = structuredClone(app);
    });
    return updated;
  },

  // ---- Test Results ----
  async getTestResults() {
    await delay(80);
    return structuredClone(getStore().testResults);
  },

  async saveTestResult(payload, actor) {
    await delay(130);
    let saved = null;
    updateStore((draft) => {
      const app = draft.applications.find((a) => a.id === payload.applicationId);
      if (!app) throw createApiError(404, 'Application not found.');
      if (actor?.role === 'recruiter' && app.companyId !== actor.companyId) {
        throw createApiError(403, 'Recruiters can only publish test results for their own company.');
      }
      const score = Number(payload.score);
      const maxMarks = Number(payload.maxMarks);
      const qualifyingMarks = Number(payload.qualifyingMarks);
      const qualified = score >= qualifyingMarks;

      if (payload.id) {
        const idx = draft.testResults.findIndex((t) => t.id === payload.id);
        if (idx === -1) throw createApiError(404, 'Test result not found.');
        draft.testResults[idx] = {
          ...draft.testResults[idx],
          ...payload,
          score,
          maxMarks,
          qualifyingMarks,
          qualified,
        };
        saved = structuredClone(draft.testResults[idx]);
      } else {
        saved = {
          id: generateId('tr'),
          applicationId: app.id,
          studentId: app.studentId,
          driveId: app.driveId,
          companyId: app.companyId,
          companyName: app.companyName,
          driveTitle: app.driveTitle,
          testType: payload.testType,
          testDate: payload.testDate,
          score,
          maxMarks,
          qualifyingMarks,
          qualified,
          feedback: payload.feedback || '',
          published: payload.published !== false,
        };
        draft.testResults.unshift(saved);
      }

      if (saved.published) {
        app.status = payload.testType;
        app.latestUpdate = `${payload.testType}: ${score}/${maxMarks} (${qualified ? 'Qualified' : 'Not Qualified'}).`;
        app.history.push({
          status: payload.testType,
          date: payload.testDate,
          note: app.latestUpdate,
        });
        addNotification(draft, {
          recipientRole: 'student',
          recipientId: app.studentId,
          title: `Test Result Published — ${app.companyName}`,
          message: `${payload.testType} score: ${score}/${maxMarks} (${qualified ? 'Qualified' : 'Not Qualified'}).`,
          type: 'Test Result',
        });
      }
    });
    return saved;
  },

  // ---- Interviews ----
  async getInterviews() {
    await delay(80);
    return structuredClone(getStore().interviews);
  },

  async saveInterview(payload, actor) {
    await delay(130);
    let saved = null;
    updateStore((draft) => {
      const app = draft.applications.find((a) => a.id === payload.applicationId);
      if (!app) throw createApiError(404, 'Application not found.');
      if (actor?.role === 'recruiter' && app.companyId !== actor.companyId) {
        throw createApiError(403, 'Recruiters can only manage interviews for their own company.');
      }

      if (payload.id) {
        const idx = draft.interviews.findIndex((i) => i.id === payload.id);
        if (idx === -1) throw createApiError(404, 'Interview not found.');
        draft.interviews[idx] = { ...draft.interviews[idx], ...payload };
        saved = structuredClone(draft.interviews[idx]);
      } else {
        saved = {
          id: generateId('iv'),
          applicationId: app.id,
          studentId: app.studentId,
          studentName: app.studentName,
          driveId: app.driveId,
          companyId: app.companyId,
          companyName: app.companyName,
          driveTitle: app.driveTitle,
          roundName: payload.roundName,
          interviewType: payload.interviewType || 'Technical Interview',
          date: payload.date,
          time: payload.time,
          mode: payload.mode || 'Online',
          venue: payload.venue || '',
          meetingLink: payload.meetingLink || '',
          instructions: payload.instructions || '',
          feedback: payload.feedback || '',
          status: payload.status || 'Scheduled',
        };
        draft.interviews.unshift(saved);
      }

      if (['Scheduled', 'Rescheduled'].includes(saved.status)) {
        app.status = 'Interview Scheduled';
        app.nextRound = saved.roundName;
        app.latestUpdate = `${saved.roundName} ${saved.status.toLowerCase()} for ${saved.date} at ${saved.time}.`;
        app.history.push({ status: 'Interview Scheduled', date: saved.date, note: app.latestUpdate });
      }

      addNotification(draft, {
        recipientRole: 'student',
        recipientId: app.studentId,
        title: `Interview ${saved.status} — ${app.companyName}`,
        message: `${saved.roundName} (${saved.mode}) on ${saved.date} at ${saved.time}.`,
        type: 'Interview',
      });
    });
    return saved;
  },

  // ---- Selection Results ----
  async getSelectionResults() {
    await delay(80);
    return structuredClone(getStore().selectionResults);
  },

  async saveSelectionResult(payload, actor) {
    await delay(140);
    let saved = null;
    updateStore((draft) => {
      const app = draft.applications.find((a) => a.id === payload.applicationId);
      if (!app) throw createApiError(404, 'Application not found.');
      if (actor?.role === 'recruiter' && app.companyId !== actor.companyId) {
        throw createApiError(403, 'Recruiters can only publish selection results for their own company.');
      }

      const today = new Date().toISOString().split('T')[0];
      const existingIdx = draft.selectionResults.findIndex((s) => s.applicationId === app.id);
      const record = {
        id: payload.id || (existingIdx >= 0 ? draft.selectionResults[existingIdx].id : generateId('sel')),
        applicationId: app.id,
        studentId: app.studentId,
        studentName: app.studentName,
        department: app.department,
        driveId: app.driveId,
        driveTitle: app.driveTitle,
        companyId: app.companyId,
        companyName: app.companyName,
        outcome: payload.outcome,
        packageLpa: payload.outcome === 'Selected' ? Number(payload.packageLpa || 0) : 0,
        selectionDate: payload.selectionDate || today,
        offerStatus: payload.offerStatus || (payload.outcome === 'Selected' ? 'Pending' : 'Declined'),
        feedback: payload.feedback || '',
        published: payload.published !== false,
      };

      if (existingIdx >= 0) {
        draft.selectionResults[existingIdx] = record;
      } else {
        draft.selectionResults.unshift(record);
      }
      saved = structuredClone(record);

      if (record.published) {
        app.status = record.outcome;
        app.latestUpdate =
          record.outcome === 'Selected'
            ? `Selected with an offered package of ${record.packageLpa} LPA.`
            : record.feedback || 'Not selected in the final evaluation.';
        app.nextRound = record.outcome === 'Selected' ? 'Offer Issued' : 'Process Ended';
        app.history.push({ status: record.outcome, date: record.selectionDate, note: app.latestUpdate });
        syncStudentPlacementStatus(draft, app.studentId);

        addNotification(draft, {
          recipientRole: 'student',
          recipientId: app.studentId,
          title: `Selection Result — ${app.companyName}`,
          message:
            record.outcome === 'Selected'
              ? `Congratulations! You have been selected for ${app.driveTitle} at ${record.packageLpa} LPA.`
              : `Your final result for ${app.driveTitle} has been published: Rejected.`,
          type: 'Selection',
        });
      }
    });
    return saved;
  },

  // ---- Notifications ----
  async getNotifications() {
    await delay(60);
    return structuredClone(getStore().notifications);
  },

  async markNotificationRead(id) {
    updateStore((draft) => {
      const n = draft.notifications.find((item) => item.id === id);
      if (n) n.read = true;
    });
    return { success: true };
  },

  async markAllNotificationsRead(role, recipientId) {
    updateStore((draft) => {
      draft.notifications.forEach((n) => {
        if (n.recipientRole === role && (!recipientId || n.recipientId === recipientId || role === 'admin')) {
          n.read = true;
        }
      });
    });
    return { success: true };
  },

  // ---- Analytics ----
  async getAnalytics(filters = {}) {
    await delay(80);
    const store = getStore();
    return computePlacementAnalytics({ ...store, filters });
  },

  // ---- Reset ----
  async resetDemoData() {
    await delay(150);
    return structuredClone(resetMockStore());
  },
};
