const fs = require('fs');

// Read the current file
const filePath = './scripts/seed_testimonials.js';
let content = fs.readFileSync(filePath, 'utf8');

// Replace all content: 'text' with content: { en: 'text' }
// Handle both single and double quotes, and escaped quotes
content = content.replace(/(\s+)content: '([^']*(?:\\'[^']*)*)'/g, (match, indent, text) => {
    return `${indent}content: { en: '${text}' }`;
});

content = content.replace(/(\s+)content: "([^"]*(?:\\"[^"]*)*)"/g, (match, indent, text) => {
    return `${indent}content: { en: "${text}" }`;
});

// Write back
fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated testimonials content structure!');
