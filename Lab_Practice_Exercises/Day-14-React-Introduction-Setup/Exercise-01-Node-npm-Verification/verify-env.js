// Day 14 - Exercise 01: Node.js and npm Environment Verification Script
// Run with: node verify-env.js

const { execSync } = require('child_process');

function getVersion(command) {
  try {
    return execSync(command, { encoding: 'utf8' }).trim();
  } catch (error) {
    return `ERROR: ${error.message}`;
  }
}

const nodeVersion = process.version;
const npmVersion = getVersion('npm -v');
const majorNode = Number(nodeVersion.replace('v', '').split('.')[0]);

console.log('===============================================');
console.log(' React Development Environment Verification');
console.log('===============================================');
console.log(`Node.js version : ${nodeVersion}`);
console.log(`npm version     : ${npmVersion}`);
console.log(`Platform        : ${process.platform} (${process.arch})`);
console.log(`Executable path : ${process.execPath}`);
console.log('-----------------------------------------------');

if (majorNode >= 18) {
  console.log('Status: PASS - Node.js meets Vite 6 / React 18 requirements (Node >= 18).');
} else {
  console.log('Status: FAIL - Please upgrade Node.js to LTS (18 or newer).');
  process.exitCode = 1;
}
console.log('===============================================');
