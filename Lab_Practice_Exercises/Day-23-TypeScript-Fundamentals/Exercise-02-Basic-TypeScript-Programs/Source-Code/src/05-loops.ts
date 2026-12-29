// 05-loops.ts — Demonstrates for, for...of, for...in, while, and do...while loops
const subjects: string[] = ["TypeScript", "Angular", "Spring Boot", "DBMS"];
const scores: number[] = [86, 91, 78, 84];

console.log("=== 05: TypeScript Loops ===");

console.log("--- for loop ---");
for (let i = 0; i < subjects.length; i++) {
  console.log(`  ${i + 1}. ${subjects[i]}: ${scores[i]}`);
}

console.log("--- for...of loop ---");
let total = 0;
for (const score of scores) {
  total += score;
}
console.log(`  Total Score: ${total}`);

console.log("--- for...in loop (object keys) ---");
const studentRecord: { [key: string]: string | number } = {
  id: 105,
  name: "Sneha Patel",
  department: "IT",
  semester: 6,
};
for (const key in studentRecord) {
  console.log(`  ${key}: ${studentRecord[key]}`);
}

console.log("--- while loop (countdown to lab submission) ---");
let daysLeft = 3;
while (daysLeft > 0) {
  console.log(`  Days remaining: ${daysLeft}`);
  daysLeft--;
}

console.log("--- do...while loop ---");
let attempt = 1;
do {
  console.log(`  Validation check attempt #${attempt}`);
  attempt++;
} while (attempt <= 2);
