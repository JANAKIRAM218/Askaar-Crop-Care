const fs = require('fs');

// Read the current file
const filePath = './scripts/seed_testimonials.js';
let content = fs.readFileSync(filePath, 'utf8');

// Fix all instances of \' }s to \'s
content = content.replace(/\\' }s/g, "\\'s");

// Write back
fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed all broken apostrophes!');
