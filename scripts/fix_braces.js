const fs = require('fs');

// Read the current file
const filePath = './scripts/seed_testimonials.js';
let content = fs.readFileSync(filePath, 'utf8');

// Fix lines that have content: { en: '...' but are missing the closing },
// They end with just a comma or period before the line break
content = content.replace(/content: { en: '([^']*)',\r?\n/g, "content: { en: '$1' },\r\n");

// Write back
fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed missing closing braces!');
