/**
 * Reusable eligibility calculation utility for DreamIT.
 * Note: Frontend checks are for user experience and demonstration only.
 * The future Spring Boot EligibilityService & ApplicationService must re-validate on the server.
 */

export function evaluateEligibility(student, drive) {
  if (!student || !drive) {
    return {
      eligible: false,
      reasons: ['Student or placement drive record is unavailable.'],
      checks: [],
    };
  }

  const criteria = drive.eligibility || {};
  const checks = [];
  const reasons = [];

  const minCgpa = Number(criteria.minCgpa ?? 0);
  const studentCgpa = Number(student.academics?.cgpa ?? 0);
  const cgpaPass = studentCgpa >= minCgpa;
  checks.push({
    label: 'Minimum CGPA',
    required: `${minCgpa.toFixed(2)}`,
    actual: `${studentCgpa.toFixed(2)}`,
    passed: cgpaPass,
  });
  if (!cgpaPass) {
    reasons.push(`CGPA ${studentCgpa.toFixed(2)} is below the required minimum of ${minCgpa.toFixed(2)}.`);
  }

  const minTenth = Number(criteria.minTenthPercentage ?? 0);
  const studentTenth = Number(student.academics?.tenthPercentage ?? 0);
  const tenthPass = studentTenth >= minTenth;
  checks.push({
    label: '10th Percentage',
    required: `${minTenth}%`,
    actual: `${studentTenth}%`,
    passed: tenthPass,
  });
  if (!tenthPass) {
    reasons.push(`10th percentage (${studentTenth}%) is below the required ${minTenth}%.`);
  }

  const minTwelfth = Number(criteria.minTwelfthPercentage ?? 0);
  const studentTwelfth = Number(student.academics?.twelfthPercentage ?? 0);
  const twelfthPass = studentTwelfth >= minTwelfth;
  checks.push({
    label: '12th Percentage',
    required: `${minTwelfth}%`,
    actual: `${studentTwelfth}%`,
    passed: twelfthPass,
  });
  if (!twelfthPass) {
    reasons.push(`12th percentage (${studentTwelfth}%) is below the required ${minTwelfth}%.`);
  }

  const maxBacklogs = Number(criteria.maxActiveBacklogs ?? 0);
  const studentBacklogs = Number(student.academics?.activeBacklogs ?? 0);
  const backlogsPass = studentBacklogs <= maxBacklogs;
  checks.push({
    label: 'Active Backlogs',
    required: `Max ${maxBacklogs}`,
    actual: `${studentBacklogs}`,
    passed: backlogsPass,
  });
  if (!backlogsPass) {
    reasons.push(`Active backlogs (${studentBacklogs}) exceed the allowed maximum of ${maxBacklogs}.`);
  }

  const allowedDepartments = Array.isArray(criteria.eligibleDepartments)
    ? criteria.eligibleDepartments
    : [];
  const deptPass =
    allowedDepartments.length === 0 || allowedDepartments.includes(student.department);
  checks.push({
    label: 'Department',
    required: allowedDepartments.length > 0 ? allowedDepartments.join(', ') : 'All',
    actual: student.department || 'Not set',
    passed: deptPass,
  });
  if (!deptPass) {
    reasons.push(
      `Department (${student.department || 'Not set'}) is not in eligible departments (${allowedDepartments.join(', ')}).`
    );
  }

  const allowedYears = Array.isArray(criteria.eligibleGraduationYears)
    ? criteria.eligibleGraduationYears.map(Number)
    : [];
  const studentYear = Number(student.graduationYear ?? student.academics?.graduationYear ?? 0);
  const yearPass = allowedYears.length === 0 || allowedYears.includes(studentYear);
  checks.push({
    label: 'Graduation Year',
    required: allowedYears.length > 0 ? allowedYears.join(', ') : 'All',
    actual: studentYear ? String(studentYear) : 'Not set',
    passed: yearPass,
  });
  if (!yearPass) {
    reasons.push(
      `Graduation year (${studentYear || 'Not set'}) does not match eligible year(s) (${allowedYears.join(', ')}).`
    );
  }

  if (criteria.requireAcademicVerification) {
    const verificationStatus = student.academics?.verificationStatus || 'Pending';
    const verifiedPass = verificationStatus === 'Verified';
    checks.push({
      label: 'Academic Verification',
      required: 'Verified',
      actual: verificationStatus,
      passed: verifiedPass,
    });
    if (!verifiedPass) {
      reasons.push(`Academic records must be verified (current status: ${verificationStatus}).`);
    }
  }

  const requiredSkills = Array.isArray(criteria.requiredSkills)
    ? criteria.requiredSkills.filter(Boolean)
    : [];
  if (requiredSkills.length > 0) {
    const studentSkillsLower = (student.technicalSkills || []).map((s) => s.trim().toLowerCase());
    const missingSkills = requiredSkills.filter(
      (req) => !studentSkillsLower.includes(req.trim().toLowerCase())
    );
    const skillsPass = missingSkills.length === 0;
    checks.push({
      label: 'Required Skills',
      required: requiredSkills.join(', '),
      actual:
        missingSkills.length === 0
          ? 'All matched'
          : `Missing: ${missingSkills.join(', ')}`,
      passed: skillsPass,
    });
    if (!skillsPass) {
      reasons.push(`Missing required skill(s): ${missingSkills.join(', ')}.`);
    }
  }

  return {
    eligible: reasons.length === 0,
    reasons,
    checks,
  };
}

export function canApplyToDrive({ student, drive, existingApplications = [], now = new Date() }) {
  const eligibility = evaluateEligibility(student, drive);
  const blockReasons = [];

  if (!drive) {
    return { allowed: false, reasons: ['Placement drive not found.'], eligibility };
  }

  const duplicate = existingApplications.some(
    (app) => app.studentId === student?.id && app.driveId === drive.id && app.status !== 'Withdrawn'
  );
  if (duplicate) {
    blockReasons.push('You have already applied to this placement drive.');
  }

  if (drive.status === 'Closed') {
    blockReasons.push('This placement drive is closed for applications.');
  } else if (drive.status === 'Cancelled') {
    blockReasons.push('This placement drive has been cancelled.');
  } else if (drive.status === 'Archived') {
    blockReasons.push('This placement drive has been archived.');
  } else if (drive.status === 'Draft') {
    blockReasons.push('This placement drive is not yet published.');
  }

  const regStart = drive.registrationStartDate ? new Date(`${drive.registrationStartDate}T00:00:00`) : null;
  const deadline = drive.applicationDeadline ? new Date(`${drive.applicationDeadline}T23:59:59`) : null;

  if (regStart && now < regStart) {
    blockReasons.push(`Registration opens on ${drive.registrationStartDate}.`);
  }
  if (deadline && now > deadline) {
    blockReasons.push(`Application deadline passed on ${drive.applicationDeadline}.`);
  }

  if (!eligibility.eligible) {
    blockReasons.push(...eligibility.reasons);
  }

  return {
    allowed: blockReasons.length === 0,
    reasons: blockReasons,
    alreadyApplied: duplicate,
    eligibility,
  };
}

export function previewEligibilityForStudents(students, criteria) {
  const mockDrive = { eligibility: criteria };
  const eligibleStudents = [];
  const ineligibleStudents = [];

  for (const student of students) {
    const result = evaluateEligibility(student, mockDrive);
    if (result.eligible) {
      eligibleStudents.push({ student, ...result });
    } else {
      ineligibleStudents.push({ student, ...result });
    }
  }

  const total = students.length;
  const percentage = total > 0 ? Math.round((eligibleStudents.length / total) * 1000) / 10 : 0;

  return {
    totalStudents: total,
    eligibleCount: eligibleStudents.length,
    ineligibleCount: ineligibleStudents.length,
    eligibilityPercentage: percentage,
    eligibleStudents,
    ineligibleStudents,
  };
}
