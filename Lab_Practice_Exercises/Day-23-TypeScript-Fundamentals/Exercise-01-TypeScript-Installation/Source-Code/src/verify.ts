import * as ts from "typescript";

const courseTitle: string = "Wipro TalentNext Phase 2 - TypeScript Fundamentals";
const portalName: string = "Student Management System";
const nodeVersion: string = process.version;
const platform: string = `${process.platform} (${process.arch})`;
const tsVersion: string = ts.version;
const isReady: boolean = true;

console.log("==================================================");
console.log("TypeScript Installation Verification");
console.log("==================================================");
console.log(`Portal Name        : ${portalName}`);
console.log(`Course             : ${courseTitle}`);
console.log(`TypeScript Version : ${tsVersion}`);
console.log(`Node.js Version    : ${nodeVersion}`);
console.log(`Platform           : ${platform}`);
console.log(`Typed Check Ready  : ${isReady ? "YES" : "NO"}`);
console.log("Status             : PASS - TypeScript compiled and executed cleanly.");
console.log("==================================================");
