// 01-variables.ts — Demonstrates let, const, type annotations, and inference
const institutionName: string = "TalentNext Engineering College";
const academicYear: number = 2026;

let studentName: string = "Aarav Sharma";
let semester: number = 6;
let isEnrolled: boolean = true;

// Type inference (TypeScript infers string and number automatically)
let department = "CSE";
let attendancePercent = 91.5;

console.log("=== 01: TypeScript Variables ===");
console.log(`Institution : ${institutionName} (${academicYear})`);
console.log(`Student     : ${studentName}`);
console.log(`Department  : ${department}`);
console.log(`Semester    : ${semester}`);
console.log(`Enrolled    : ${isEnrolled}`);
console.log(`Attendance  : ${attendancePercent}%`);

// Updating mutable variables declared with 'let'
semester = 7;
attendancePercent = 94.0;
console.log(`Updated Semester   : ${semester}`);
console.log(`Updated Attendance : ${attendancePercent}%`);
