console.log('=== 03: Node.js Buffers Demo ===');

const part1 = Buffer.from('Student Portal: ', 'utf8');
const part2 = Buffer.from('Aarav Sharma (91%)', 'utf8');
const combined = Buffer.concat([part1, part2]);

console.log('Part 1 bytes   :', Buffer.byteLength(part1));
console.log('Part 2 bytes   :', Buffer.byteLength(part2));
console.log('Combined text  :', combined.toString('utf8'));
console.log('Base64 encoded :', combined.toString('base64'));
console.log('Hex preview    :', combined.subarray(0, 12).toString('hex'));
console.log('Byte length    :', combined.length);
console.log('JSON length    :', combined.toJSON().data.length);

const allocated = Buffer.alloc(6, 'A');
console.log('Buffer.alloc(6):', allocated.toString('utf8'));
