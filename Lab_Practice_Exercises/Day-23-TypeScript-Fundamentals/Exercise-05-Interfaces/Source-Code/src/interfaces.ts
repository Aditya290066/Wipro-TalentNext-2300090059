interface ICourse {
  courseCode: string;
  courseTitle: string;
  credits: number;
}

interface IStudent {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  courses: ICourse[];
}

interface IGradable {
  marks: number;
  getGrade(): string;
  isPassed(): boolean;
}

class Student implements IStudent, IGradable {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
  courses: ICourse[];

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number,
    courses: ICourse[]
  ) {
    this.studentId = studentId;
    this.studentName = studentName;
    this.department = department;
    this.email = email;
    this.marks = marks;
    this.courses = courses;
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

  getTotalCredits(): number {
    return this.courses.reduce((sum, course) => sum + course.credits, 0);
  }

  printTranscript(): void {
    console.log("--------------------------------------------------");
    console.log(`Student     : ${this.studentName} (ID: ${this.studentId})`);
    console.log(`Department  : ${this.department}`);
    console.log(`Email       : ${this.email}`);
    console.log(`Marks       : ${this.marks} | Grade: ${this.getGrade()} | Passed: ${this.isPassed()}`);
    console.log(`Courses (${this.getTotalCredits()} credits total):`);
    for (const c of this.courses) {
      console.log(`  - [${c.courseCode}] ${c.courseTitle} (${c.credits} cr)`);
    }
  }
}

console.log("=== Day 23 · Exercise 05: TypeScript Interfaces ===");

const angularCourse: ICourse = {
  courseCode: "FS-204",
  courseTitle: "Angular & TypeScript",
  credits: 4,
};
const springCourse: ICourse = {
  courseCode: "FS-201",
  courseTitle: "Spring Boot REST APIs",
  credits: 4,
};
const dbCourse: ICourse = {
  courseCode: "FS-202",
  courseTitle: "Relational Databases",
  credits: 3,
};

const enrolledStudent = new Student(
  401,
  "Meera Krishnan",
  "CSE",
  "meera.krishnan@student.edu",
  87,
  [angularCourse, springCourse, dbCourse]
);

enrolledStudent.printTranscript();
console.log("--------------------------------------------------");
