// 02-data-types.ts — Demonstrates primitive, tuple, enum, union, and literal types
enum Department {
  CSE = "Computer Science & Engineering",
  ECE = "Electronics & Communication",
  IT = "Information Technology",
  CSIT = "CS & Information Technology",
  MECH = "Mechanical Engineering",
}

const studentId: number = 101;
const fullName: string = "Priya Nair";
const hasScholarship: boolean = true;
const middleName: null = null;
const remarks: undefined = undefined;

// Tuple: fixed order [rollNo, studentName, cgpa]
const studentSummary: [string, string, number] = ["23CSE001", fullName, 9.1];

// Union type: ID can be numeric or string code
let externalId: number | string = 5001;
console.log("=== 02: TypeScript Data Types ===");
console.log(`ID (number)    : ${studentId}`);
console.log(`Name (string)  : ${fullName}`);
console.log(`Scholarship    : ${hasScholarship}`);
console.log(`Department     : ${Department.CSE}`);
console.log(`Middle Name    : ${middleName}`);
console.log(`Remarks        : ${remarks}`);
console.log(`Tuple Summary  : Roll=${studentSummary[0]}, Name=${studentSummary[1]}, CGPA=${studentSummary[2]}`);
console.log(`Union ID (1)   : ${externalId} (${typeof externalId})`);

externalId = "EXT-5001";
console.log(`Union ID (2)   : ${externalId} (${typeof externalId})`);

// Literal type
type FeeStatus = "PAID" | "PENDING" | "PARTIAL";
const currentFeeStatus: FeeStatus = "PAID";
console.log(`Fee Status     : ${currentFeeStatus}`);
