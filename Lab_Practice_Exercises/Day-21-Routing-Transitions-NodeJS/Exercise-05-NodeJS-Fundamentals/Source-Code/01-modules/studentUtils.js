function calculateAverage(marksList) {
  if (!Array.isArray(marksList) || marksList.length === 0) return 0;
  const sum = marksList.reduce((acc, value) => acc + value, 0);
  return Number((sum / marksList.length).toFixed(2));
}

function getGrade(marks) {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B';
  if (marks >= 60) return 'C';
  return 'D';
}

function formatStudentSummary(student) {
  return `${student.name} (${student.department}) — ${student.marks}% [Grade: ${getGrade(student.marks)}]`;
}

module.exports = {
  calculateAverage,
  getGrade,
  formatStudentSummary,
};
