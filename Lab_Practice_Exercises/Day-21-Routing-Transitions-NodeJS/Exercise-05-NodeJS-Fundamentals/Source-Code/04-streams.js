const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'sample-students.csv');
const outputDir = path.join(__dirname, 'output');
const outputPath = path.join(outputDir, 'students-copy.csv');

fs.mkdirSync(outputDir, { recursive: true });

console.log('=== 04: Node.js Streams Demo ===');
const readStream = fs.createReadStream(inputPath, { encoding: 'utf8', highWaterMark: 64 });
const writeStream = fs.createWriteStream(outputPath, { encoding: 'utf8' });

let chunkCount = 0;
let totalBytes = 0;

readStream.on('data', (chunk) => {
  chunkCount += 1;
  totalBytes += Buffer.byteLength(chunk, 'utf8');
  console.log(`Chunk #${chunkCount} received (${Buffer.byteLength(chunk, 'utf8')} bytes)`);
});

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log(`Piped ${totalBytes} bytes across ${chunkCount} chunks to output/students-copy.csv`);
  const copiedPreview = fs.readFileSync(outputPath, 'utf8').trim().split('\n');
  console.log(`Copied lines   : ${copiedPreview.length}`);
  fs.unlinkSync(outputPath);
  if (fs.readdirSync(outputDir).length === 0) {
    fs.rmdirSync(outputDir);
  }
  console.log('Cleanup done   : removed temporary copy');
});

readStream.on('error', (err) => console.error('Read error:', err.message));
writeStream.on('error', (err) => console.error('Write error:', err.message));
