const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const TestimonialSchema = new mongoose.Schema({}, { strict: false });
const Testimonial = mongoose.model('Testimonial', TestimonialSchema);

async function checkTestimonials() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const testimonials = await Testimonial.find();
        console.log(`Total testimonials: ${testimonials.length}`);

        let issueCount = 0;
        testimonials.forEach((t, idx) => {
            if (!t.content || typeof t.content !== 'object') {
                console.log(`\nISSUE ${++issueCount}: Testimonial "${t.name}" has invalid content structure`);
                console.log('Content:', t.content);
            } else if (!t.content.en || typeof t.content.en !== 'string') {
                console.log(`\nISSUE ${++issueCount}: Testimonial "${t.name}" has invalid content.en`);
                console.log('Content.en type:', typeof t.content.en);
                console.log('Content.en value:', t.content.en);
                console.log('Full content:', t.content);
            }
        });

        if (issueCount === 0) {
            console.log('\n✓ All testimonials have valid content structure!');
        } else {
            console.log(`\n✗ Found ${issueCount} testimonials with issues`);
        }

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkTestimonials();
