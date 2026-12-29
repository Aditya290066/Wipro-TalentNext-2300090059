export const APP_NAME = 'DreamIT';
export const APP_FULL_TITLE = 'DreamIT — University Placement Management System';
export const APP_TAGLINE = 'Connecting Talent with Opportunities.';

export const ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
  RECRUITER: 'recruiter',
};

export const ROLE_LABELS = {
  student: 'Student',
  admin: 'Placement Officer',
  recruiter: 'Recruiter',
};

export const DEPARTMENTS = [
  'CSE',
  'CSIT',
  'IT',
  'AI & ML',
  'AI & DS',
  'ECE',
  'EEE',
];

export const SPECIALIZATIONS = [
  'Cybersecurity and Blockchain',
  'Artificial Intelligence',
  'Data Science',
  'Cloud Computing',
  'Full Stack Development',
  'Embedded Systems',
  'Power Systems',
];

export const EMPLOYMENT_TYPES = [
  'Full-Time',
  'Internship',
  'Internship + PPO',
];

export const DRIVE_STATUSES = [
  'Draft',
  'Upcoming',
  'Open',
  'Closed',
  'Cancelled',
  'Archived',
];

export const APPLICATION_STATUSES = [
  'Applied',
  'Under Review',
  'Aptitude Test',
  'Technical Test',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected',
  'Withdrawn',
];

export const APPLICATION_TIMELINE_ORDER = [
  'Applied',
  'Under Review',
  'Aptitude Test',
  'Technical Test',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
];

export const ALLOWED_STATUS_TRANSITIONS = {
  Applied: ['Under Review', 'Aptitude Test', 'Shortlisted', 'Rejected', 'Withdrawn'],
  'Under Review': ['Aptitude Test', 'Technical Test', 'Shortlisted', 'Rejected', 'Withdrawn'],
  'Aptitude Test': ['Technical Test', 'Shortlisted', 'Rejected', 'Withdrawn'],
  'Technical Test': ['Shortlisted', 'Interview Scheduled', 'Rejected', 'Withdrawn'],
  Shortlisted: ['Interview Scheduled', 'Selected', 'Rejected', 'Withdrawn'],
  'Interview Scheduled': ['Interview Scheduled', 'Selected', 'Rejected'],
  Selected: ['Selected'],
  Rejected: ['Rejected'],
  Withdrawn: ['Withdrawn'],
};

export const INTERVIEW_TYPES = ['Technical Interview', 'HR Interview', 'Managerial Interview'];
export const INTERVIEW_MODES = ['Online', 'Offline'];
export const INTERVIEW_STATUSES = ['Scheduled', 'Rescheduled', 'Completed', 'Cancelled'];
export const VERIFICATION_STATUSES = ['Pending', 'Verified', 'Rejected'];
export const RECRUITER_APPROVAL_STATUSES = ['Pending', 'Approved', 'Rejected', 'Suspended'];
export const TEST_TYPES = ['Aptitude Test', 'Technical Test'];

export const OFFER_STATUSES = ['Pending', 'Accepted', 'Declined'];

export const DEMO_ACCOUNTS = [
  {
    role: 'student',
    label: 'Student (Eligible)',
    email: 'student@dreamit.com',
    password: 'Student@123',
    note: 'CGPA 9.02 · CSE · Verified',
  },
  {
    role: 'student',
    label: 'Student (Ineligible Demo)',
    email: 'ineligible@dreamit.com',
    password: 'Student@123',
    note: 'CGPA 6.50 · IT · Below 7.0 cutoff',
  },
  {
    role: 'admin',
    label: 'Placement Officer / Admin',
    email: 'admin@dreamit.com',
    password: 'Admin@123',
    note: 'Full placement administration',
  },
  {
    role: 'recruiter',
    label: 'Recruiter',
    email: 'recruiter@dreamit.com',
    password: 'Recruiter@123',
    note: 'Microsoft University Hiring',
  },
];

export const DEFAULT_API_BASE_URL = 'http://localhost:8080';

export const STATUS_TONES = {
  // Application / Placement
  Applied: 'info',
  'Under Review': 'neutral',
  'Aptitude Test': 'warning',
  'Technical Test': 'warning',
  Shortlisted: 'info',
  'Interview Scheduled': 'info',
  Selected: 'success',
  Placed: 'success',
  Unplaced: 'neutral',
  Rejected: 'error',
  Withdrawn: 'neutral',
  // Drives
  Open: 'success',
  Upcoming: 'info',
  Draft: 'neutral',
  Closed: 'neutral',
  Cancelled: 'error',
  Archived: 'neutral',
  // Verification / Approvals
  Verified: 'success',
  Approved: 'success',
  Pending: 'warning',
  Suspended: 'error',
  Active: 'success',
  Inactive: 'neutral',
  // Eligibility & Tests
  Eligible: 'success',
  'Not Eligible': 'error',
  Qualified: 'success',
  'Not Qualified': 'error',
  // Interviews
  Scheduled: 'info',
  Rescheduled: 'warning',
  Completed: 'success',
  // Offers
  Accepted: 'success',
  Declined: 'error',
};
