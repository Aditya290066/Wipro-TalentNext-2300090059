const { calculateAverage, formatStudentSummary } = require('./studentUtils');

const students = [
  { name: 'Aarav Sharma', department: 'Computer Science', marks: 91 },
  { name: 'Diya Patel', department: 'Information Technology', marks: 95 },
  { name: 'Rohan Verma', department: 'Electronics', marks: 78 },
];

console.log('=== 01: CommonJS Modules Demo ===');
students.forEach((student) => {
  console.log('-', formatStudentSummary(student));
});

const avg = calculateAverage(students.map((s) => s.marks));
console.log(`Batch Average Marks: ${avg}%`);
