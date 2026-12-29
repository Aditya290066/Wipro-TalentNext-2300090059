const pkg = require('./package.json');

console.log('=== 02: npm & package.json Demo ===');
console.log(`Package Name   : ${pkg.name}`);
console.log(`Version        : ${pkg.version}`);
console.log(`Description    : ${pkg.description}`);
console.log(`Entry Point    : ${pkg.main}`);
console.log(`Node Engine    : ${pkg.engines.node}`);
console.log(`Current Node   : ${process.version}`);
console.log(`npm Scripts    : ${Object.keys(pkg.scripts).join(', ')}`);
console.log(`Dependencies   : ${Object.keys(pkg.dependencies).length} runtime, ${Object.keys(pkg.devDependencies).length} dev`);
