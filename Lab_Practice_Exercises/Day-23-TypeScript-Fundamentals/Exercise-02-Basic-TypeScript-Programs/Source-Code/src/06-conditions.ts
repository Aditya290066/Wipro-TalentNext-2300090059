// 06-conditions.ts — Demonstrates if/else if/else, ternary operator, and switch statement
function evaluateStudent(name: string, marks: number, deptCode: string): void {
  console.log(`Evaluating: ${name} (${deptCode}, Marks: ${marks})`);

  // if / else if / else
  if (marks >= 75) {
    console.log("  Result Category : Distinction");
  } else if (marks >= 60) {
    console.log("  Result Category : First Class");
  } else if (marks >= 40) {
    console.log("  Result Category : Pass");
  } else {
    console.log("  Result Category : Fail (Needs Re-exam)");
  }

  // Ternary operator
  const status: string = marks >= 40 ? "PASS" : "FAIL";
  console.log(`  Status Badge    : ${status}`);

  // switch statement
  let labRoom: string;
  switch (deptCode) {
    case "CSE":
      labRoom = "Lab A-201";
      break;
    case "ECE":
      labRoom = "Lab B-104";
      break;
    case "IT":
      labRoom = "Lab C-302";
      break;
    default:
      labRoom = "General Computing Lab";
      break;
  }
  console.log(`  Assigned Lab    : ${labRoom}`);
}

console.log("=== 06: TypeScript Conditions ===");
evaluateStudent("Aarav Sharma", 88, "CSE");
evaluateStudent("Rohan Verma", 54, "ECE");
evaluateStudent("Vikram Rao", 32, "MECH");
