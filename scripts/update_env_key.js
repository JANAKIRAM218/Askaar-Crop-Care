
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '../.env');
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
    console.error('Error: OPENAI_API_KEY environment variable is not set.');
    process.exit(1);
}

try {
    let content = '';

    if (fs.existsSync(envPath)) {
        content = fs.readFileSync(envPath, 'utf8');
    }

    let lines = content.split(/\r?\n/);
    let found = false;

    lines = lines.map(line => {
        if (line.trim().startsWith('OPENAI_API_KEY=')) {
            found = true;
            return `OPENAI_API_KEY=${apiKey}`;
        }
        return line;
    });

    if (!found) {
        lines.push(`OPENAI_API_KEY=${apiKey}`);
    }

    fs.writeFileSync(envPath, lines.join('\n').replace(/\n+$/, '') + '\n');

    console.log('Successfully updated .env with OPENAI_API_KEY');

} catch (error) {
    console.error('Error updating .env:', error.message);
    process.exit(1);
}
