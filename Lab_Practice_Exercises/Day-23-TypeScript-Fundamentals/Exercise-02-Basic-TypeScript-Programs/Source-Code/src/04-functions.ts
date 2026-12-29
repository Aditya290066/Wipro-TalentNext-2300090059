// 04-functions.ts — Demonstrates typed parameters, return types, optional & default parameters
function calculatePercentage(obtained: number, maxMarks: number = 500): number {
  return (obtained / maxMarks) * 100;
}

function getGradeLabel(percentage: number): string {
  if (percentage >= 85) return "A+ (Distinction)";
  if (percentage >= 70) return "A (First Class)";
  if (percentage >= 55) return "B (Second Class)";
  if (percentage >= 40) return "C (Pass)";
  return "F (Fail)";
}

const formatStudentBanner = (name: string, dept: string, email?: string): string => {
  const contact = email ?? "not provided";
  return `Student: ${name} | Dept: ${dept} | Email: ${contact}`;
};

console.log("=== 04: TypeScript Functions ===");
const pct1 = calculatePercentage(435);
const pct2 = calculatePercentage(310, 400);

console.log(formatStudentBanner("Aarav Sharma", "CSE", "aarav.sharma@student.edu"));
console.log(`Score 435/500 : ${pct1.toFixed(2)}% -> ${getGradeLabel(pct1)}`);
console.log(formatStudentBanner("Rohan Verma", "ECE"));
console.log(`Score 310/400 : ${pct2.toFixed(2)}% -> ${getGradeLabel(pct2)}`);
