const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

let genAI = null;
let model = null;
let rawKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || '';
rawKey = rawKey.replace(/^["']|["']$/g, '').trim();
console.log(`Loaded Key Length: ${rawKey.length}`);
console.log(`Loaded Key Start: ${rawKey.substring(0, 5)}...`);

if (rawKey && rawKey.length > 10) {
    try {
        genAI = new GoogleGenerativeAI(rawKey);
        model = genAI.getGenerativeModel({ model: "gemini-pro" });
        console.log("Google Generative AI Client Initialized");
    } catch (e) {
        console.error("Error initializing Google AI client:", e.message);
    }
} else {
    console.log("GOOGLE_API_KEY not found or invalid. Skipping translation.");
}

// Updated Schema definition to support multilingual content
const TestimonialSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        role: { type: String, enum: ['farmer', 'dealer', 'employee'], required: true },
        location: { type: String },
        content: {
            en: { type: String, required: true },
            te: String,
            hi: String,
            kn: String
        },
        mediaUrl: { type: String },
        mediaType: { type: String, enum: ['image', 'video'] },
        rating: { type: Number, min: 1, max: 5 },
        isFeatured: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);

const rawTestimonials = [
    {
        name: 'Ramesh Patel',
        role: 'farmer',
        location: 'Gujarat, India',
        contentBase: 'Using Askaar products has significantly increased my cotton yield. The quality of the crop is much better than previous years. I highly recommend their growth promoters.',
        mediaUrl: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Suresh Kumar',
        role: 'farmer',
        location: 'Punjab, India',
        contentBase: 'I was facing severe pest issues in my wheat farm. Askaar\'s bio-pesticides worked like magic. Eco-friendly and very effective.',
        mediaUrl: 'https://images.unsplash.com/photo-1627914875386-897db6727284?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: true
    },
    {
        name: 'Anita Devi',
        role: 'farmer',
        location: 'Bihar, India',
        contentBase: 'My vegetable farm has never looked this green! The micronutrient supplements from Askaar really helped improve the soil health.',
        mediaUrl: 'https://images.unsplash.com/photo-1623039497026-068d61d15764?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Venkatesh Rao',
        role: 'farmer',
        location: 'Andhra Pradesh, India',
        contentBase: 'Excellent results with the new bio-fertilizer range. It is cost-effective and creates a visible difference in just a few weeks.',
        mediaUrl: 'https://images.unsplash.com/photo-1589417978255-7589d6e467d0?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Kishan Lal',
        role: 'farmer',
        location: 'Rajasthan, India',
        contentBase: 'Water scarcity is a big issue for us, but Askaar\'s drought-resistant formulas helped my Bajra crop survive and thrive.',
        mediaUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: true
    },
    {
        name: 'Meera Reddy',
        role: 'farmer',
        location: 'Telangana, India',
        contentBase: 'I have tried many products for Chilli farming, but nothing beats the results I got from Askaar\'s virus control kit.',
        mediaUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Rajesh Singh',
        role: 'dealer',
        location: 'Uttar Pradesh, India',
        contentBase: 'Askaar Crop Care has been a reliable partner for my business. Their products are in high demand and the farmers are very satisfied.',
        mediaUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Srinivas Rao',
        role: 'dealer',
        location: 'Warangal, Telangana',
        contentBase: 'Since partnering with Askaar, I have seen a 40% increase in repeat customers. The farmers trust their bio-fertilizers blindly.',
        mediaUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Basavaraj Patil',
        role: 'dealer',
        location: 'Gulbarga, Karnataka',
        contentBase: 'Timely delivery and excellent technical support team. Askaar helps us explain the usage to farmers very effectively.',
        mediaUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Praveen Kumar',
        role: 'dealer',
        location: 'Guntur, Andhra Pradesh',
        contentBase: 'The demand for their chilli special kit in Guntur is huge. It really helps in controlling viral diseases effectively.',
        mediaUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Amit Verma',
        role: 'employee',
        location: 'Field Officer, Haryana',
        contentBase: 'Field visits show consistent improvement in crop resistance to local diseases after application of our new fungicide protocol.',
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'K. Reddy',
        role: 'employee',
        location: 'Agronomist, Nalgonda',
        contentBase: 'Observed significant root development in paddy fields treated with our Oxyzen promoter. Farmers are reporting 15-20% higher yields.',
        mediaUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Manjunath Swamy',
        role: 'employee',
        location: 'Field Officer, Davanagere',
        contentBase: 'Our campaign on soil health awareness is working. Soil testing reports show better organic carbon levels in farms using our soil conditioners.',
        mediaUrl: 'https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    }
];

const translateContent = async (text) => {
    if (!model) {
        console.warn("GOOGLE_API_KEY missing. Skipping translation, using English fallback.");
        return { hi: text, te: text, kn: text };
    }

    try {
        const prompt = `Translate the following English text into user-friendly and natural sounding Hindi (hi), Telugu (te), and Kannada (kn). 
        Return ONLY a valid JSON object where keys are the language codes ('hi', 'te', 'kn') and values are the translations.
        Do not include Markdown formatting or extra text.
        
        Text: "${text}"`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textResponse = response.text();

        try {
            // Cleanup json formatting if AI adds it
            const jsonStr = textResponse.replace(/^```json/, '').replace(/^```/, '').replace(/```$/, '').trim();
            return JSON.parse(jsonStr);
        } catch (e) {
            console.error("Failed to parse JSON response from Google AI:", textResponse);
            // Fallback empty translation if parsing fails
            return { hi: text, te: text, kn: text };
        }
    } catch (error) {
        console.error(`Google AI API Error for text "${text.substring(0, 20)}...":`, error);
        return { hi: text, te: text, kn: text };
    }
};

const seedTestimonials = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is not defined in .env');
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Clear existing testimonials
        await Testimonial.deleteMany({});
        console.log('Cleared existing testimonials');

        const processedTestimonials = [];
        console.log(`Starting translation for ${rawTestimonials.length} items using Google AI...`);

        // Process sequentially
        for (const item of rawTestimonials) {
            console.log(`Translating content for: ${item.name}`);
            const translations = await translateContent(item.contentBase);

            processedTestimonials.push({
                name: item.name,
                role: item.role,
                location: item.location,
                content: {
                    en: item.contentBase,
                    hi: translations.hi,
                    te: translations.te,
                    kn: translations.kn
                },
                mediaUrl: item.mediaUrl,
                mediaType: item.mediaType,
                rating: item.rating,
                isFeatured: item.isFeatured
            });

            // Add slight delay to avoid rate limits if any
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        // Insert new ones
        await Testimonial.insertMany(processedTestimonials);
        console.log(`Inserted ${processedTestimonials.length} multilingual testimonials`);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedTestimonials();
