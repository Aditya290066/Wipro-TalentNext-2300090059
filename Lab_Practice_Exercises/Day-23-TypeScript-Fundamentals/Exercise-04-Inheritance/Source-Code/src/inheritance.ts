class Person {
  protected name: string;
  protected email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  getRole(): string {
    return "Person";
  }

  displayInfo(): void {
    console.log(`Role        : ${this.getRole()}`);
    console.log(`Name        : ${this.name}`);
    console.log(`Email       : ${this.email}`);
  }
}

class Student extends Person {
  protected studentId: number;
  protected department: string;
  protected marks: number;

  constructor(
    studentId: number,
    name: string,
    email: string,
    department: string,
    marks: number
  ) {
    super(name, email);
    this.studentId = studentId;
    this.department = department;
    this.marks = marks;
  }

  override getRole(): string {
    return "Student";
  }

  getResult(): string {
    return this.marks >= 40 ? "PASS" : "FAIL";
  }

  override displayInfo(): void {
    super.displayInfo();
    console.log(`Student ID  : ${this.studentId}`);
    console.log(`Department  : ${this.department}`);
    console.log(`Marks       : ${this.marks} (${this.getResult()})`);
  }
}

class UndergraduateStudent extends Student {
  private semester: number;
  private minorSubject: string;

  constructor(
    studentId: number,
    name: string,
    email: string,
    department: string,
    marks: number,
    semester: number,
    minorSubject: string
  ) {
    super(studentId, name, email, department, marks);
    this.semester = semester;
    this.minorSubject = minorSubject;
  }

  override getRole(): string {
    return "Undergraduate Student";
  }

  override displayInfo(): void {
    super.displayInfo();
    console.log(`Semester    : ${this.semester}`);
    console.log(`Minor       : ${this.minorSubject}`);
  }
}

console.log("=== Day 23 · Exercise 04: TypeScript Inheritance ===");

const person = new Person("Dr. Kavita Mehta", "kavita.mehta@college.edu");
const student = new Student(201, "Rohan Verma", "rohan.verma@student.edu", "IT", 78);
const ugStudent = new UndergraduateStudent(
  301,
  "Sneha Patel",
  "sneha.patel@student.edu",
  "CSIT",
  89,
  6,
  "Cloud Computing"
);

console.log("--------------------------------------------------");
person.displayInfo();
console.log("--------------------------------------------------");
student.displayInfo();
console.log("--------------------------------------------------");
ugStudent.displayInfo();
console.log("--------------------------------------------------");
