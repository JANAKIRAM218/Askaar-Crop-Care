const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'seed_testimonials_prod.js');
let content = fs.readFileSync(filePath, 'utf8');

// Strategy 3: Search for "en: '...'," followed immediately by "mediaUrl:"
// If found, insert " }" before the comma or just replace "," with " },"
// We verify it doesn't already have a brace
const fixedContent = content.replace(
    /(en: '.*'),(\s*[\r\n]+\s*mediaUrl:)/g,
    (match, p1, p2) => {
        // If p1 already ends with }, ignore
        if (p1.trim().endsWith('},')) return match;
        return p1 + ' },' + p2;
    }
);

fs.writeFileSync(filePath, fixedContent, 'utf8');
console.log('Fixed syntax using lookahead strategy in seed_testimonials_prod.js');
