// 03-arrays.ts — Demonstrates typed arrays and common array methods
const studentNames: string[] = ["Aarav", "Priya", "Rohan", "Sneha", "Vikram"];
const marksList: Array<number> = [88, 94, 72, 65, 38];

console.log("=== 03: TypeScript Arrays ===");
console.log("Initial Students :", studentNames.join(", "));
console.log("Initial Marks    :", marksList.join(", "));

// Adding and inspecting elements
studentNames.push("Meera");
marksList.push(81);
console.log(`After Push Count : ${studentNames.length} students`);

// Higher-order array operations
const passedMarks: number[] = marksList.filter((m: number) => m >= 40);
const bonusMarks: number[] = marksList.map((m: number) => Math.min(100, m + 2));
const totalMarks: number = marksList.reduce((sum: number, m: number) => sum + m, 0);
const averageMarks: number = totalMarks / marksList.length;
const highestMark: number = Math.max(...marksList);

console.log("Passed Marks     :", passedMarks.join(", "));
console.log("With +2 Bonus    :", bonusMarks.join(", "));
console.log(`Total Marks      : ${totalMarks}`);
console.log(`Average Marks    : ${averageMarks.toFixed(2)}`);
console.log(`Highest Mark     : ${highestMark}`);
