const fs = require('fs');

// Read the current file
const filePath = './scripts/seed_testimonials.js';
let content = fs.readFileSync(filePath, 'utf8');

// Fix the broken line first
content = content.replace(
    /content: { en: 'I was facing severe pest issues in my wheat farm\. Askaar\\' }s bio-pesticides worked like magic\. Eco-friendly and very effective\.',/g,
    "content: { en: 'I was facing severe pest issues in my wheat farm. Askaar\\'s bio-pesticides worked like magic. Eco-friendly and very effective.' },"
);

// Fix any other broken patterns where the closing quote is missing
content = content.replace(/content: { en: '([^}]+)' }/g, (match, text) => {
    // If text contains an unmatched quote pattern, fix it
    if (text.includes("\\' }s")) {
        text = text.replace("\\' }s", "\\'s");
    }
    return `content: { en: '${text}' }`;
});

// Write back
fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed broken quotes in testimonials!');
