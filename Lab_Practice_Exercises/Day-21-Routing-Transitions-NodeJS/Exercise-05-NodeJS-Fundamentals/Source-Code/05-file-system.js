const fs = require('fs/promises');
const path = require('path');

async function run() {
  console.log('=== 05: Node.js Async File System (fs.promises) Demo ===');
  const outputDir = path.join(__dirname, 'output');
  const filePath = path.join(outputDir, 'student-log.txt');

  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(filePath, 'Student Log Initialized\n', 'utf8');
  await fs.appendFile(filePath, '101 - Aarav Sharma - CS - 91%\n', 'utf8');
  await fs.appendFile(filePath, '102 - Diya Patel - IT - 95%\n', 'utf8');

  const content = await fs.readFile(filePath, 'utf8');
  const entries = await fs.readdir(outputDir);
  const stats = await fs.stat(filePath);

  console.log('Directory files:', entries.join(', '));
  console.log('File size bytes:', stats.size);
  console.log('--- File Content ---');
  console.log(content.trim());

  await fs.unlink(filePath);
  await fs.rmdir(outputDir);
  console.log('Cleanup done   : temporary output/ removed');
}

run().catch((err) => {
  console.error('File system demo failed:', err.message);
  process.exit(1);
});
