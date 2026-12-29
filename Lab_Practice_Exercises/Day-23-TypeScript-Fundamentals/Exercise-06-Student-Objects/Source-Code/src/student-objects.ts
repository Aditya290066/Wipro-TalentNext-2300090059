interface StudentRecord {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

class Student implements StudentRecord {
  constructor(
    public studentId: number,
    public studentName: string,
    public department: string,
    public email: string,
    public marks: number
  ) {}

  isPassed(): boolean {
    return this.marks >= 40;
  }

  getGrade(): string {
    if (this.marks >= 90) return "A+";
    if (this.marks >= 80) return "A";
    if (this.marks >= 70) return "B";
    if (this.marks >= 55) return "C";
    if (this.marks >= 40) return "D";
    return "F";
  }

  toSummaryLine(): string {
    const status = this.isPassed() ? "PASS" : "FAIL";
    return `[${this.studentId}] ${this.studentName.padEnd(16)} | ${this.department.padEnd(4)} | Marks: ${String(this.marks).padStart(3)} | Grade: ${this.getGrade().padEnd(2)} | ${status}`;
  }
}

const students: Student[] = [
  new Student(101, "Aarav Sharma", "CSE", "aarav.sharma@student.edu", 92),
  new Student(102, "Priya Nair", "ECE", "priya.nair@student.edu", 81),
  new Student(103, "Rohan Verma", "IT", "rohan.verma@student.edu", 68),
  new Student(104, "Sneha Patel", "CSIT", "sneha.patel@student.edu", 95),
  new Student(105, "Vikram Rao", "MECH", "vikram.rao@student.edu", 34),
  new Student(106, "Ananya Iyer", "CSE", "ananya.iyer@student.edu", 74),
];

console.log("=== Day 23 · Exercise 06: Student Objects Collection ===");
console.log("\nAll Enrolled Students:");
console.log("----------------------------------------------------------------------");
students.forEach((s) => console.log(s.toSummaryLine()));

const passedStudents: Student[] = students.filter((s) => s.isPassed());
console.log(`\nPassed Students (${passedStudents.length} of ${students.length}):`);
console.log("----------------------------------------------------------------------");
passedStudents.forEach((s) => console.log(s.toSummaryLine()));

const totalMarks: number = students.reduce((sum, s) => sum + s.marks, 0);
const averageMarks: number = totalMarks / students.length;

const topScorer: Student = students.reduce((best, current) =>
  current.marks > best.marks ? current : best
);

console.log("\nSummary Statistics:");
console.log("----------------------------------------------------------------------");
console.log(`Total Students : ${students.length}`);
console.log(`Passed Count   : ${passedStudents.length}`);
console.log(`Failed Count   : ${students.length - passedStudents.length}`);
console.log(`Average Marks  : ${averageMarks.toFixed(2)} / 100`);
console.log(`Top Scorer     : ${topScorer.studentName} (${topScorer.department}) - ${topScorer.marks} marks (${topScorer.getGrade()})`);
console.log("----------------------------------------------------------------------");
