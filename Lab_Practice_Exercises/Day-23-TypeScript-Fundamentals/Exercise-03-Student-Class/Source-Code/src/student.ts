class Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number
  ) {
    this.studentId = studentId;
    this.studentName = studentName;
    this.department = department;
    this.email = email;
    this.marks = marks;
  }

  getGrade(): string {
    if (this.marks >= 90) return "A+";
    if (this.marks >= 80) return "A";
    if (this.marks >= 70) return "B";
    if (this.marks >= 55) return "C";
    if (this.marks >= 40) return "D";
    return "F";
  }

  isPassed(): boolean {
    return this.marks >= 40;
  }

  displayDetails(): void {
    console.log("--------------------------------------------------");
    console.log(`Student ID  : ${this.studentId}`);
    console.log(`Name        : ${this.studentName}`);
    console.log(`Department  : ${this.department}`);
    console.log(`Email       : ${this.email}`);
    console.log(`Marks       : ${this.marks} / 100`);
    console.log(`Grade       : ${this.getGrade()}`);
    console.log(`Status      : ${this.isPassed() ? "PASSED" : "FAILED"}`);
  }
}

console.log("=== Day 23 · Exercise 03: Student Class ===");

const student1 = new Student(101, "Aarav Sharma", "CSE", "aarav.sharma@student.edu", 92);
const student2 = new Student(102, "Priya Nair", "ECE", "priya.nair@student.edu", 68);
const student3 = new Student(103, "Vikram Rao", "MECH", "vikram.rao@student.edu", 35);

student1.displayDetails();
student2.displayDetails();
student3.displayDetails();
console.log("--------------------------------------------------");
