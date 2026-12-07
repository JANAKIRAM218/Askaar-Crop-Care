const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '../.env');
const apiKey = "AIzaSyAVAD5GrCBCXK8WKHYpixvY9xzyYcAZTaU";

try {
    let content = '';
    if (fs.existsSync(envPath)) {
        content = fs.readFileSync(envPath, 'utf8');
    }

    // Split into lines
    let lines = content.split('\n');
    let found = false;

    // Update existing key if found
    lines = lines.map(line => {
        if (line.trim().startsWith('GOOGLE_API_KEY=')) {
            found = true;
            return `GOOGLE_API_KEY=${apiKey}`;
        }
        return line;
    });

    // Append if not found
    if (!found) {
        if (lines.length > 0 && lines[lines.length - 1].trim() !== '') {
            lines.push('');
        }
        lines.push(`GOOGLE_API_KEY=${apiKey}`);
    }

    // Write back
    fs.writeFileSync(envPath, lines.join('\n'));
    console.log('Successfully updated .env with GOOGLE_API_KEY');

} catch (error) {
    console.error('Error updating .env:', error);
    process.exit(1);
}
