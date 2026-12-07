const fs = require('fs');

// Read the current file
const filePath = './scripts/seed_testimonials.js';
let content = fs.readFileSync(filePath, 'utf8');

console.log('Original file size:', content.length);

// Fix lines where content: { en: '...' is NOT followed by },
// Handle both \r\n and \n line endings
// Pattern: content: { en: '...' followed by newline (not },)
const before = content;
content = content.replace(/content: \{ en: '([^']*)'\s*\r?\n(\s+)mediaUrl:/g, "content: { en: '$1' },\r\n$2mediaUrl:");

console.log('After fix file size:', content.length);
console.log('Changes made:', before !== content);

// Write back
fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed missing closing braces for content objects!');
