const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{10,15}$/;
const URL_REGEX = /^https?:\/\/.+\..+/i;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

export function isValidPhone(phone) {
  return PHONE_REGEX.test(String(phone || '').trim());
}

export function isValidUrl(url) {
  if (!url) return true;
  return URL_REGEX.test(String(url).trim());
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  if (!email || !email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export function validateStudentRegistration(data) {
  const errors = {};
  if (!data.fullName?.trim()) errors.fullName = 'Full name is required.';
  if (!data.studentId?.trim()) errors.studentId = 'Student ID is required.';
  if (!data.email?.trim()) {
    errors.email = 'University email is required.';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!data.phone?.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!isValidPhone(data.phone)) {
    errors.phone = 'Enter a valid 10–15 digit phone number.';
  }
  if (!data.department) errors.department = 'Department is required.';
  if (!data.graduationYear) {
    errors.graduationYear = 'Graduation year is required.';
  }
  if (!data.password || data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!data.acceptTerms) {
    errors.acceptTerms = 'You must accept the terms and conditions.';
  }
  return errors;
}

export function validateRecruiterRegistration(data) {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'Recruiter name is required.';
  if (!data.companyName?.trim()) errors.companyName = 'Company name is required.';
  if (!data.email?.trim()) {
    errors.email = 'Official email is required.';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Enter a valid official email address.';
  }
  if (!data.phone?.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!isValidPhone(data.phone)) {
    errors.phone = 'Enter a valid 10–15 digit phone number.';
  }
  if (!data.designation?.trim()) errors.designation = 'Designation is required.';
  if (data.website && !isValidUrl(data.website)) {
    errors.website = 'Enter a valid URL starting with http:// or https://.';
  }
  if (!data.password || data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateAcademics(data) {
  const errors = {};
  const tenth = Number(data.tenthPercentage);
  const twelfth = Number(data.twelfthPercentage);
  const cgpa = Number(data.cgpa);
  const activeBacklogs = Number(data.activeBacklogs);
  const clearedBacklogs = Number(data.clearedBacklogs);

  if (!data.tenthBoard?.trim()) errors.tenthBoard = '10th board is required.';
  if (data.tenthPercentage === '' || Number.isNaN(tenth) || tenth < 0 || tenth > 100) {
    errors.tenthPercentage = '10th percentage must be between 0 and 100.';
  }
  if (!data.twelfthBoard?.trim()) errors.twelfthBoard = '12th board is required.';
  if (data.twelfthPercentage === '' || Number.isNaN(twelfth) || twelfth < 0 || twelfth > 100) {
    errors.twelfthPercentage = '12th percentage must be between 0 and 100.';
  }
  if (data.cgpa === '' || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    errors.cgpa = 'CGPA must be between 0 and 10.';
  }
  if (!Number.isInteger(activeBacklogs) || activeBacklogs < 0) {
    errors.activeBacklogs = 'Active backlogs must be a non-negative integer.';
  }
  if (!Number.isInteger(clearedBacklogs) || clearedBacklogs < 0) {
    errors.clearedBacklogs = 'Cleared backlogs must be a non-negative integer.';
  }
  if (Array.isArray(data.semesterSgpa)) {
    data.semesterSgpa.forEach((sgpa, idx) => {
      const val = Number(sgpa.sgpa);
      if (sgpa.sgpa !== '' && (Number.isNaN(val) || val < 0 || val > 10)) {
        errors[`sgpa_${idx}`] = `Semester ${sgpa.semester} SGPA must be between 0 and 10.`;
      }
    });
  }
  return errors;
}

export function validateDriveForm(data) {
  const errors = {};
  if (!data.companyId) errors.companyId = 'Company is required.';
  if (!data.title?.trim()) errors.title = 'Job title is required.';
  if (!data.description?.trim()) errors.description = 'Job description is required.';
  const ctc = Number(data.ctcLpa);
  if (data.ctcLpa === '' || Number.isNaN(ctc) || ctc <= 0) {
    errors.ctcLpa = 'Package (CTC in LPA) must be greater than 0.';
  }
  if (!data.location?.trim()) errors.location = 'Job location is required.';
  const vacancies = Number(data.vacancies);
  if (!Number.isInteger(vacancies) || vacancies < 1) {
    errors.vacancies = 'Vacancies must be a positive integer.';
  }
  if (!data.registrationStartDate) errors.registrationStartDate = 'Start date is required.';
  if (!data.applicationDeadline) errors.applicationDeadline = 'Application deadline is required.';
  if (!data.driveDate) errors.driveDate = 'Drive date is required.';

  if (data.registrationStartDate && data.applicationDeadline) {
    if (new Date(data.applicationDeadline) < new Date(data.registrationStartDate)) {
      errors.applicationDeadline = 'Deadline cannot be earlier than registration start date.';
    }
  }
  if (data.applicationDeadline && data.driveDate) {
    if (new Date(data.driveDate) < new Date(data.applicationDeadline)) {
      errors.driveDate = 'Drive date cannot be earlier than application deadline.';
    }
  }

  const minCgpa = Number(data.minCgpa ?? 0);
  if (Number.isNaN(minCgpa) || minCgpa < 0 || minCgpa > 10) {
    errors.minCgpa = 'Minimum CGPA must be between 0 and 10.';
  }
  const minTenth = Number(data.minTenthPercentage ?? 0);
  if (Number.isNaN(minTenth) || minTenth < 0 || minTenth > 100) {
    errors.minTenthPercentage = 'Minimum 10th percentage must be between 0 and 100.';
  }
  const minTwelfth = Number(data.minTwelfthPercentage ?? 0);
  if (Number.isNaN(minTwelfth) || minTwelfth < 0 || minTwelfth > 100) {
    errors.minTwelfthPercentage = 'Minimum 12th percentage must be between 0 and 100.';
  }
  const maxBacklogs = Number(data.maxActiveBacklogs ?? 0);
  if (!Number.isInteger(maxBacklogs) || maxBacklogs < 0) {
    errors.maxActiveBacklogs = 'Maximum active backlogs must be a non-negative integer.';
  }

  return errors;
}

export function validateTestResult(data) {
  const errors = {};
  if (!data.applicationId) errors.applicationId = 'Applicant is required.';
  if (!data.testType) errors.testType = 'Test type is required.';
  if (!data.testDate) errors.testDate = 'Test date is required.';

  const score = Number(data.score);
  const maxMarks = Number(data.maxMarks);
  const qualifyingMarks = Number(data.qualifyingMarks);

  if (Number.isNaN(maxMarks) || maxMarks <= 0) {
    errors.maxMarks = 'Maximum marks must be greater than 0.';
  }
  if (Number.isNaN(qualifyingMarks) || qualifyingMarks < 0 || qualifyingMarks > maxMarks) {
    errors.qualifyingMarks = 'Qualifying marks must be between 0 and maximum marks.';
  }
  if (data.score === '' || Number.isNaN(score) || score < 0 || score > maxMarks) {
    errors.score = 'Score must be between 0 and maximum marks.';
  }
  return errors;
}

export function validateInterviewForm(data) {
  const errors = {};
  if (!data.applicationId) errors.applicationId = 'Applicant is required.';
  if (!data.roundName?.trim()) errors.roundName = 'Interview round name is required.';
  if (!data.date) errors.date = 'Interview date is required.';
  if (!data.time) errors.time = 'Interview time is required.';
  if (data.mode === 'Online' && !data.meetingLink?.trim()) {
    errors.meetingLink = 'Meeting link is required for online interviews.';
  }
  if (data.mode === 'Online' && data.meetingLink && !isValidUrl(data.meetingLink)) {
    errors.meetingLink = 'Enter a valid meeting URL starting with http:// or https://.';
  }
  if (data.mode === 'Offline' && !data.venue?.trim()) {
    errors.venue = 'Venue is required for offline interviews.';
  }
  return errors;
}

export function validateSelectionResult(data) {
  const errors = {};
  if (!data.applicationId) errors.applicationId = 'Applicant is required.';
  if (!data.outcome || !['Selected', 'Rejected'].includes(data.outcome)) {
    errors.outcome = 'Outcome must be Selected or Rejected.';
  }
  if (data.outcome === 'Selected') {
    const pkg = Number(data.packageLpa);
    if (data.packageLpa === '' || Number.isNaN(pkg) || pkg <= 0) {
      errors.packageLpa = 'Offered package (LPA) must be greater than 0.';
    }
  }
  return errors;
}
