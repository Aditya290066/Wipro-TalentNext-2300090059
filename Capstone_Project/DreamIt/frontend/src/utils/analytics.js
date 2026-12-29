import { evaluateEligibility } from './eligibility';

/**
 * Pure analytics calculators derived strictly from the shared mock dataset.
 * Placement percentage uses unique placed students rather than total offers.
 * Division-by-zero is guarded across every metric.
 */

export function calculateMedian(values) {
  if (!Array.isArray(values) || values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Math.round(((sorted[mid - 1] + sorted[mid]) / 2) * 100) / 100;
  }
  return Math.round(sorted[mid] * 100) / 100;
}

export function computePlacementAnalytics({
  students = [],
  companies = [],
  drives = [],
  applications = [],
  selectionResults = [],
  interviews = [],
  filters = {},
}) {
  const filteredStudents = students.filter((s) => {
    if (filters.department && filters.department !== 'All' && s.department !== filters.department) {
      return false;
    }
    if (
      filters.graduationYear &&
      filters.graduationYear !== 'All' &&
      String(s.graduationYear) !== String(filters.graduationYear)
    ) {
      return false;
    }
    return true;
  });

  const studentIds = new Set(filteredStudents.map((s) => s.id));
  const selectedRecords = selectionResults.filter((sr) => {
    if (sr.outcome !== 'Selected' || !sr.published) return false;
    if (!studentIds.has(sr.studentId)) return false;
    if (filters.companyId && filters.companyId !== 'All' && sr.companyId !== filters.companyId) {
      return false;
    }
    if (filters.dateFrom && sr.selectionDate && sr.selectionDate < filters.dateFrom) return false;
    if (filters.dateTo && sr.selectionDate && sr.selectionDate > filters.dateTo) return false;
    return true;
  });

  const uniquePlacedIds = new Set(selectedRecords.map((r) => r.studentId));
  const totalStudents = filteredStudents.length;
  const placedStudents = uniquePlacedIds.size;
  const unplacedStudents = Math.max(0, totalStudents - placedStudents);
  const placementPercentage =
    totalStudents > 0 ? Math.round((placedStudents / totalStudents) * 1000) / 10 : 0;

  const verifiedStudents = filteredStudents.filter(
    (s) => s.academics?.verificationStatus === 'Verified'
  ).length;

  const packages = selectedRecords.map((r) => Number(r.packageLpa || 0)).filter((v) => v > 0);
  const highestPackage = packages.length > 0 ? Math.max(...packages) : 0;
  const averagePackage =
    packages.length > 0
      ? Math.round((packages.reduce((sum, p) => sum + p, 0) / packages.length) * 100) / 100
      : 0;
  const medianPackage = calculateMedian(packages);

  const filteredDrives = drives.filter((d) => {
    if (filters.companyId && filters.companyId !== 'All' && d.companyId !== filters.companyId) {
      return false;
    }
    return true;
  });

  const activeDrives = filteredDrives.filter((d) => d.status === 'Open').length;

  const filteredApps = applications.filter((a) => {
    if (!studentIds.has(a.studentId)) return false;
    if (filters.companyId && filters.companyId !== 'All' && a.companyId !== filters.companyId) {
      return false;
    }
    if (filters.dateFrom && a.appliedDate && a.appliedDate < filters.dateFrom) return false;
    if (filters.dateTo && a.appliedDate && a.appliedDate > filters.dateTo) return false;
    return true;
  });

  const upcomingInterviews = interviews.filter(
    (iv) =>
      ['Scheduled', 'Rescheduled'].includes(iv.status) &&
      studentIds.has(iv.studentId) &&
      (!filters.companyId || filters.companyId === 'All' || iv.companyId === filters.companyId)
  ).length;

  // Department-wise placement stats
  const deptMap = {};
  for (const s of filteredStudents) {
    const dept = s.department || 'Other';
    if (!deptMap[dept]) {
      deptMap[dept] = { department: dept, total: 0, placed: 0, unplaced: 0, rate: 0 };
    }
    deptMap[dept].total += 1;
    if (uniquePlacedIds.has(s.id)) {
      deptMap[dept].placed += 1;
    }
  }
  const departmentStats = Object.values(deptMap)
    .map((d) => ({
      ...d,
      unplaced: d.total - d.placed,
      rate: d.total > 0 ? Math.round((d.placed / d.total) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.placed - a.placed || a.department.localeCompare(b.department));

  // Monthly placement trends
  const monthMap = {};
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (const sr of selectedRecords) {
    const date = sr.selectionDate ? new Date(sr.selectionDate) : null;
    if (!date || Number.isNaN(date.getTime())) continue;
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const label = `${monthNames[date.getMonth()]} ${String(date.getFullYear()).slice(2)}`;
    if (!monthMap[key]) {
      monthMap[key] = { key, month: label, selections: 0, applications: 0 };
    }
    monthMap[key].selections += 1;
  }
  for (const app of filteredApps) {
    const date = app.appliedDate ? new Date(app.appliedDate) : null;
    if (!date || Number.isNaN(date.getTime())) continue;
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const label = `${monthNames[date.getMonth()]} ${String(date.getFullYear()).slice(2)}`;
    if (!monthMap[key]) {
      monthMap[key] = { key, month: label, selections: 0, applications: 0 };
    }
    monthMap[key].applications += 1;
  }
  const monthlyTrends = Object.values(monthMap).sort((a, b) => a.key.localeCompare(b.key));

  // Company-wise selections
  const companyMap = {};
  for (const sr of selectedRecords) {
    const comp = companies.find((c) => c.id === sr.companyId);
    const name = comp?.name || sr.companyName || 'Unknown';
    if (!companyMap[name]) {
      companyMap[name] = { company: name, selections: 0, avgPackage: 0, totalPkg: 0 };
    }
    companyMap[name].selections += 1;
    companyMap[name].totalPkg += Number(sr.packageLpa || 0);
  }
  const companyStats = Object.values(companyMap)
    .map((c) => ({
      company: c.company,
      selections: c.selections,
      avgPackage:
        c.selections > 0 ? Math.round((c.totalPkg / c.selections) * 10) / 10 : 0,
    }))
    .sort((a, b) => b.selections - a.selections);

  // Package distribution buckets
  const packageBuckets = [
    { range: '3–6 LPA', count: 0 },
    { range: '6–10 LPA', count: 0 },
    { range: '10–15 LPA', count: 0 },
    { range: '15–20 LPA', count: 0 },
    { range: '20+ LPA', count: 0 },
  ];
  for (const pkg of packages) {
    if (pkg < 6) packageBuckets[0].count += 1;
    else if (pkg < 10) packageBuckets[1].count += 1;
    else if (pkg < 15) packageBuckets[2].count += 1;
    else if (pkg < 20) packageBuckets[3].count += 1;
    else packageBuckets[4].count += 1;
  }

  // Application status distribution
  const statusMap = {};
  for (const app of filteredApps) {
    statusMap[app.status] = (statusMap[app.status] || 0) + 1;
  }
  const applicationStatusDistribution = Object.entries(statusMap).map(([status, count]) => ({
    status,
    count,
  }));

  // Eligible vs ineligible against standard baseline (7.0 CGPA, 0 active backlogs)
  const baselineDrive = {
    eligibility: {
      minCgpa: 7.0,
      minTenthPercentage: 60,
      minTwelfthPercentage: 60,
      maxActiveBacklogs: 0,
      eligibleDepartments: [],
      eligibleGraduationYears: [],
      requireAcademicVerification: false,
    },
  };
  let eligibleCount = 0;
  let ineligibleCount = 0;
  for (const s of filteredStudents) {
    if (evaluateEligibility(s, baselineDrive).eligible) eligibleCount += 1;
    else ineligibleCount += 1;
  }
  const eligibilityDistribution = [
    { name: 'Eligible (≥7.0 CGPA)', value: eligibleCount },
    { name: 'Ineligible', value: ineligibleCount },
  ];

  const participatingCompanies = new Set(filteredDrives.map((d) => d.companyId)).size;

  return {
    overview: {
      totalStudents,
      verifiedStudents,
      totalCompanies: companies.length,
      participatingCompanies,
      activeDrives,
      totalDrives: filteredDrives.length,
      totalApplications: filteredApps.length,
      placedStudents,
      unplacedStudents,
      totalOffers: selectedRecords.length,
      placementPercentage,
      highestPackage,
      averagePackage,
      medianPackage,
      upcomingInterviews,
    },
    departmentStats,
    monthlyTrends,
    companyStats,
    packageBuckets,
    applicationStatusDistribution,
    eligibilityDistribution,
  };
}

export function calculateProfileCompletion(student) {
  if (!student) return 0;
  const fields = [
    Boolean(student.fullName),
    Boolean(student.email),
    Boolean(student.phone),
    Boolean(student.department),
    Boolean(student.specialization),
    Boolean(student.careerObjective),
    (student.technicalSkills || []).length > 0,
    (student.softSkills || []).length > 0,
    (student.projects || []).length > 0,
    (student.certifications || []).length > 0,
    Boolean(student.githubUrl || student.linkedinUrl || student.portfolioUrl),
    Boolean(student.resumeName),
    Boolean(student.academics?.cgpa),
    Boolean(student.academics?.tenthPercentage && student.academics?.twelfthPercentage),
  ];
  const filled = fields.filter(Boolean).length;
  return Math.round((filled / fields.length) * 100);
}
