const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

// Simple Schema definition to avoid TS compilation issues in raw node script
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

const testimonials = [
    // ============ FARMER TESTIMONIALS ============
    {
        name: 'Ramesh Patel',
        role: 'farmer',
        location: 'Gujarat, India',
        content: { en: 'Using Askaar products has significantly increased my cotton yield. The quality of the crop is much better than previous years. I highly recommend their growth promoters.' },
        mediaUrl: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Suresh Kumar',
        role: 'farmer',
        location: 'Punjab, India',
        content: { en: 'I was facing severe pest issues in my wheat farm. Askaar\'s bio-pesticides worked like magic. Eco-friendly and very effective.' },
        mediaUrl: 'https://images.unsplash.com/photo-1627914875386-897db6727284?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: true
    },
    {
        name: 'Anita Devi',
        role: 'farmer',
        location: 'Bihar, India',
        content: { en: 'My vegetable farm has never looked this green! The micronutrient supplements from Askaar really helped improve the soil health.' },
        mediaUrl: 'https://images.unsplash.com/photo-1623039497026-068d61d15764?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Venkatesh Rao',
        role: 'farmer',
        location: 'Andhra Pradesh, India',
        content: { en: 'Excellent results with the new bio-fertilizer range. It is cost-effective and creates a visible difference in just a few weeks.' },
        mediaUrl: 'https://images.unsplash.com/photo-1589417978255-7589d6e467d0?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Kishan Lal',
        role: 'farmer',
        location: 'Rajasthan, India',
        content: { en: 'Water scarcity is a big issue for us, but Askaar\'s drought-resistant formulas helped my Bajra crop survive and thrive.',
        mediaUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: true
    },
    {
        name: 'Meera Reddy',
        role: 'farmer',
        location: 'Telangana, India',
        content: { en: 'I have tried many products for Chilli farming, but nothing beats the results I got from Askaar\'s virus control kit.',
        mediaUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Lakshmi Naidu',
        role: 'farmer',
        location: 'Tamil Nadu, India',
        content: { en: 'My paddy fields have shown remarkable improvement after using Askaar\'s organic fertilizers. The grain quality is excellent and the yield has increased by 25%.',
        mediaUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Balwinder Singh',
        role: 'farmer',
        location: 'Ludhiana, Punjab',
        content: { en: 'The technical team from Askaar visited my farm and provided excellent guidance. Their customized nutrient plan for my sugarcane crop worked wonders.' },
        mediaUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Ganga Ram',
        role: 'farmer',
        location: 'Madhya Pradesh, India',
        content: { en: 'I switched to Askaar\'s soybean special kit last season. The results were outstanding - healthier plants, better pod formation, and higher market price.',
        mediaUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Chandrakant Desai',
        role: 'farmer',
        location: 'Maharashtra, India',
        content: { en: 'My grape vineyard was suffering from nutrient deficiency. Askaar\'s micronutrient spray brought back the lush green color within weeks. Highly satisfied!',
        mediaUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Prakash Gowda',
        role: 'farmer',
        location: 'Mysore, Karnataka',
        content: { en: 'Using Askaar products for my coffee plantation. The plants are healthier, berries are bigger, and the overall quality has improved significantly.' },
        mediaUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Shanti Devi',
        role: 'farmer',
        location: 'Uttarakhand, India',
        content: { en: 'My organic vegetable farm has benefited greatly from Askaar\'s bio-fertilizers. Customers love the quality and I\'m getting premium prices at the market.',
        mediaUrl: 'https://images.unsplash.com/photo-1592921870789-04563d55041c?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Nagaraju Yadav',
        role: 'farmer',
        location: 'Karimnagar, Telangana',
        content: { en: 'The turmeric crop this year was exceptional thanks to Askaar\'s rhizome booster. The color and size are perfect for export quality.',
        mediaUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Dinesh Choudhary',
        role: 'farmer',
        location: 'Jaipur, Rajasthan',
        content: { en: 'In our arid climate, water management is crucial. Askaar\'s water retention formula has helped my mustard crop withstand dry spells effectively.',
        mediaUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Arjun Reddy',
        role: 'farmer',
        location: 'Kurnool, Andhra Pradesh',
        content: { en: 'My groundnut yield doubled after following Askaar\'s complete crop care program. The pods are well-formed and the oil content is excellent.',
        mediaUrl: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },

    // ============ DEALER TESTIMONIALS ============
    {
        name: 'Rajesh Singh',
        role: 'dealer',
        location: 'Uttar Pradesh, India',
        content: { en: 'Askaar Crop Care has been a reliable partner for my business. Their products are in high demand and the farmers are very satisfied.' },
        mediaUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Srinivas Rao',
        role: 'dealer',
        location: 'Warangal, Telangana',
        content: { en: 'Since partnering with Askaar, I have seen a 40% increase in repeat customers. The farmers trust their bio-fertilizers blindly.' },
        mediaUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Basavaraj Patil',
        role: 'dealer',
        location: 'Gulbarga, Karnataka',
        content: { en: 'Timely delivery and excellent technical support team. Askaar helps us explain the usage to farmers very effectively.' },
        mediaUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Praveen Kumar',
        role: 'dealer',
        location: 'Guntur, Andhra Pradesh',
        content: { en: 'The demand for their chilli special kit in Guntur is huge. It really helps in controlling viral diseases effectively.' },
        mediaUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Mahesh Agarwal',
        role: 'dealer',
        location: 'Indore, Madhya Pradesh',
        content: { en: 'Askaar\'s product range is comprehensive and covers all major crops in our region. The profit margins are good and stock movement is excellent.',
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Sunil Joshi',
        role: 'dealer',
        location: 'Nashik, Maharashtra',
        content: { en: 'The grape farmers in our area swear by Askaar products. My sales have tripled in the last two years. Great quality and competitive pricing.' },
        mediaUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Ramakrishna Murthy',
        role: 'dealer',
        location: 'Vijayawada, Andhra Pradesh',
        content: { en: 'Askaar provides excellent dealer support with regular training programs. This helps us serve farmers better and build long-term relationships.' },
        mediaUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Harpreet Kaur',
        role: 'dealer',
        location: 'Patiala, Punjab',
        content: { en: 'The packaging is excellent and shelf life is good. Farmers appreciate the clear instructions in Punjabi on the labels. Very professional company.' },
        mediaUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Ganesh Bhosale',
        role: 'dealer',
        location: 'Kolhapur, Maharashtra',
        content: { en: 'Their sugarcane products are the best in the market. Farmers see visible results and always come back for more. My business has grown 50% since partnering with Askaar.' },
        mediaUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Ashok Reddy',
        role: 'dealer',
        location: 'Nizamabad, Telangana',
        content: { en: 'The credit facility and return policy are very dealer-friendly. Askaar truly cares about their distribution partners. Highly recommend joining their network.' },
        mediaUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Vikas Sharma',
        role: 'dealer',
        location: 'Meerut, Uttar Pradesh',
        content: { en: 'Fast-moving products with good margins. The marketing support from Askaar helps us reach more farmers. Very satisfied with the partnership.' },
        mediaUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Narayana Swamy',
        role: 'dealer',
        location: 'Mandya, Karnataka',
        content: { en: 'Their technical team conducts regular farmer meetings in our area. This creates awareness and drives sales. Excellent business model.' },
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },

    // ============ EMPLOYEE TESTIMONIALS (Field Reports) ============
    {
        name: 'Amit Verma',
        role: 'employee',
        location: 'Field Officer, Haryana',
        content: { en: 'Field visits show consistent improvement in crop resistance to local diseases after application of our new fungicide protocol.' },
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'K. Reddy',
        role: 'employee',
        location: 'Agronomist, Nalgonda',
        content: { en: 'Observed significant root development in paddy fields treated with our Oxyzen promoter. Farmers are reporting 15-20% higher yields.' },
        mediaUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Manjunath Swamy',
        role: 'employee',
        location: 'Field Officer, Davanagere',
        content: { en: 'Our campaign on soil health awareness is working. Soil testing reports show better organic carbon levels in farms using our soil conditioners.' },
        mediaUrl: 'https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Priya Sharma',
        role: 'employee',
        location: 'Research Scientist, R&D Center',
        content: { en: 'Our new bio-stimulant formulation has shown 30% better nutrient uptake in controlled trials. Excited to see the field results this season.' },
        mediaUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Rajendra Prasad',
        role: 'employee',
        location: 'Regional Manager, Bihar',
        content: { en: 'Conducted 25 farmer training sessions this quarter. The adoption rate of our integrated pest management solutions has increased by 40%.' },
        mediaUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Deepak Kumar',
        role: 'employee',
        location: 'Field Officer, Guntur',
        content: { en: 'The chilli farmers in Guntur are extremely happy with our virus control kit. Reduced crop loss from 30% to less than 5% in treated fields.' },
        mediaUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: true
    },
    {
        name: 'Sunita Rao',
        role: 'employee',
        location: 'Quality Control Manager, Manufacturing',
        content: { en: 'Maintaining strict quality standards across all batches. Our lab tests consistently show 98%+ purity levels, ensuring farmers get the best products.' },
        mediaUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Anil Patil',
        role: 'employee',
        location: 'Technical Advisor, Maharashtra',
        content: { en: 'Helped 150+ grape farmers optimize their nutrient management this season. The feedback has been overwhelmingly positive with better fruit quality.' },
        mediaUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Lakshman Goud',
        role: 'employee',
        location: 'Field Officer, Warangal',
        content: { en: 'Witnessed remarkable transformation in cotton fields using our integrated nutrient program. Farmers are achieving 20-25% higher yields consistently.' },
        mediaUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Kavita Singh',
        role: 'employee',
        location: 'Agronomist, Punjab',
        content: { en: 'Our wheat special program is showing excellent results. Grain weight and protein content have improved significantly in demonstration plots.' },
        mediaUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Venkatesh Naidu',
        role: 'employee',
        location: 'Field Officer, Tamil Nadu',
        content: { en: 'The paddy farmers are very satisfied with our silicon-based products. Better stem strength and reduced lodging issues reported across 200+ acres.' },
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Ramesh Babu',
        role: 'employee',
        location: 'Training Coordinator, Andhra Pradesh',
        content: { en: 'Organized 30+ dealer training programs this year. The knowledge transfer is helping dealers provide better technical support to farmers.' },
        mediaUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },

    // ============ ADDITIONAL FARMER TESTIMONIALS ============
    {
        name: 'Mohan Das',
        role: 'farmer',
        location: 'Kolar, Karnataka',
        content: { en: 'My tomato crop was suffering from early blight. Askaar\'s fungicide solution controlled it completely. Now my plants are healthy and productive.',
        mediaUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Parvati Bai',
        role: 'farmer',
        location: 'Chhattisgarh, India',
        content: { en: 'Using Askaar\'s organic manure for my rice fields. The soil quality has improved and I\'m getting better prices for organic produce.',
        mediaUrl: 'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Jagdish Prajapati',
        role: 'farmer',
        location: 'Ahmedabad, Gujarat',
        content: { en: 'My banana plantation has never looked better. The bunch weight has increased by 30% after using Askaar\'s potassium-rich fertilizers.',
        mediaUrl: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Subhash Yadav',
        role: 'farmer',
        location: 'Agra, Uttar Pradesh',
        content: { en: 'Potato farming is tricky but Askaar\'s complete tuber care program made it easy. Excellent tuber size and minimal disease issues.',
        mediaUrl: 'https://images.unsplash.com/photo-1608178398319-48f814d0750c?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Savitri Devi',
        role: 'farmer',
        location: 'Shimla, Himachal Pradesh',
        content: { en: 'Apple orchards need special care. Askaar\'s micronutrient spray has improved fruit color and shelf life significantly. Very happy with results.',
        mediaUrl: 'https://images.unsplash.com/photo-1619546952812-340b8a7a5d3c?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Ravi Shankar',
        role: 'farmer',
        location: 'Coimbatore, Tamil Nadu',
        content: { en: 'My coconut trees were showing yellowing symptoms. After soil testing and using Askaar\'s recommended nutrients, they are back to full health.',
        mediaUrl: 'https://images.unsplash.com/photo-1598966739654-5e9cef67f0e6?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Bharat Singh',
        role: 'farmer',
        location: 'Bareilly, Uttar Pradesh',
        content: { en: 'Mentha farming requires precise nutrition. Askaar\'s specialized formula has increased my oil yield by 20%. Excellent product quality.',
        mediaUrl: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca44?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Mallikarjun Gowda',
        role: 'farmer',
        location: 'Hassan, Karnataka',
        content: { en: 'Areca nut cultivation is our tradition. Askaar\'s products have helped control root rot disease effectively. Very satisfied with the support.',
        mediaUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Kamlesh Patel',
        role: 'farmer',
        location: 'Anand, Gujarat',
        content: { en: 'My dairy farm also has fodder crops. Askaar\'s growth promoters have increased the green fodder yield substantially. Cows are healthier too.',
        mediaUrl: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Santosh Kumar',
        role: 'farmer',
        location: 'Patna, Bihar',
        content: { en: 'Maize crop quality has improved dramatically. The cobs are bigger and the grain is uniform. Market price is also better now.' },
        mediaUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Rani Kumari',
        role: 'farmer',
        location: 'Jharkhand, India',
        content: { en: 'Growing pulses organically with Askaar\'s bio-fertilizers. The nodulation is excellent and yield is comparable to chemical farming.',
        mediaUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Gopal Krishna',
        role: 'farmer',
        location: 'Wayanad, Kerala',
        content: { en: 'My pepper vines are thriving with Askaar\'s organic nutrients. The berry size and pungency are excellent. Export quality has improved.',
        mediaUrl: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Harish Chandra',
        role: 'farmer',
        location: 'Haridwar, Uttarakhand',
        content: { en: 'Basmati rice cultivation needs precision. Askaar\'s aromatic rice special program has enhanced the fragrance and grain length perfectly.',
        mediaUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Laxman Naik',
        role: 'farmer',
        location: 'Goa, India',
        content: { en: 'Cashew plantation management is easier with Askaar products. The nut quality and yield have both improved significantly this season.' },
        mediaUrl: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Manjula Devi',
        role: 'farmer',
        location: 'Visakhapatnam, Andhra Pradesh',
        content: { en: 'My flower cultivation business has bloomed with Askaar\'s flower special nutrients. The colors are vibrant and flowers last longer.',
        mediaUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },

    // ============ ADDITIONAL DEALER TESTIMONIALS ============
    {
        name: 'Kiran Deshmukh',
        role: 'dealer',
        location: 'Aurangabad, Maharashtra',
        content: { en: 'The brand reputation of Askaar is excellent in our region. Farmers ask for it by name. Stock turnover is very fast and profits are consistent.' },
        mediaUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Venkatachalam Iyer',
        role: 'dealer',
        location: 'Thanjavur, Tamil Nadu',
        content: { en: 'Paddy farmers trust Askaar products completely. The technical support team visits regularly and helps solve farmer problems. Great partnership.' },
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Dilip Choudhary',
        role: 'dealer',
        location: 'Sikar, Rajasthan',
        content: { en: 'In our dry region, water-saving products are crucial. Askaar\'s range is perfect for our climate. Farmers see real benefits and recommend to others.',
        mediaUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Shyam Sundar',
        role: 'dealer',
        location: 'Bhubaneswar, Odisha',
        content: { en: 'The product quality is consistent across batches. No complaints from farmers. The company support during crop issues is commendable.' },
        mediaUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Mohan Lal Gupta',
        role: 'dealer',
        location: 'Kanpur, Uttar Pradesh',
        content: { en: 'Been dealing with Askaar for 5 years now. The relationship keeps getting better. New product launches are always well-researched and effective.' },
        mediaUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Prakash Naik',
        role: 'dealer',
        location: 'Belgaum, Karnataka',
        content: { en: 'The seasonal schemes and dealer incentives are very attractive. Marketing materials are professional and help in promoting products effectively.' },
        mediaUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Abdul Rahman',
        role: 'dealer',
        location: 'Hyderabad, Telangana',
        content: { en: 'Urban farming is growing and Askaar has products for terrace gardens too. This diversification has opened new market segments for us.' },
        mediaUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 4,
        isFeatured: false
    },
    {
        name: 'Ramesh Chandra',
        role: 'dealer',
        location: 'Dehradun, Uttarakhand',
        content: { en: 'Hill farming has unique challenges. Askaar understands this and provides suitable solutions. Farmers in hilly areas are very satisfied.' },
        mediaUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Bhaskar Rao',
        role: 'dealer',
        location: 'Rajahmundry, Andhra Pradesh',
        content: { en: 'The aqua farming products from Askaar are gaining popularity. Fish farmers are seeing better growth rates and disease resistance.' },
        mediaUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Tejpal Singh',
        role: 'dealer',
        location: 'Amritsar, Punjab',
        content: { en: 'The product range for wheat and rice covers all stages of crop growth. Farmers get complete solutions from one brand. Very convenient.' },
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },

    // ============ ADDITIONAL EMPLOYEE TESTIMONIALS ============
    {
        name: 'Sanjay Kulkarni',
        role: 'employee',
        location: 'Product Development Manager, R&D',
        content: { en: 'Our latest nano-technology based foliar spray is showing 40% better absorption rates in lab tests. This will revolutionize nutrient delivery.' },
        mediaUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Geeta Krishnan',
        role: 'employee',
        location: 'Field Officer, Kerala',
        content: { en: 'Rubber plantation owners are very happy with our new tapping panel stimulant. Latex yield has increased by 18% without affecting tree health.' },
        mediaUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Harish Babu',
        role: 'employee',
        location: 'Technical Support, Customer Care',
        content: { en: 'Handling 50+ farmer queries daily. The satisfaction rate is over 95%. Our products deliver what we promise and farmers appreciate that.' },
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Nirmala Reddy',
        role: 'employee',
        location: 'Agronomist, Kurnool',
        content: { en: 'Conducted soil health camps in 20 villages. The awareness about balanced nutrition is increasing. Farmers are moving away from NPK-only approach.' },
        mediaUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Vikram Singh Rathore',
        role: 'employee',
        location: 'Regional Sales Manager, Rajasthan',
        content: { en: 'Our dealer network has grown by 60% this year. The trust in Askaar brand is helping us expand into new territories rapidly.' },
        mediaUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Archana Desai',
        role: 'employee',
        location: 'Environmental Compliance Officer, HQ',
        content: { en: 'All our products meet international environmental standards. We are committed to sustainable agriculture and it shows in our formulations.' },
        mediaUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Mahendra Pratap',
        role: 'employee',
        location: 'Field Officer, Madhya Pradesh',
        content: { en: 'Soybean farmers are achieving record yields with our complete crop nutrition program. The protein content in beans is also higher.' },
        mediaUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Pooja Menon',
        role: 'employee',
        location: 'Digital Marketing Manager, HQ',
        content: { en: 'Our farmer education videos have reached 2 million views. Digital literacy among farmers is growing and we are there to guide them.' },
        mediaUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Sudhir Jha',
        role: 'employee',
        location: 'Field Officer, West Bengal',
        content: { en: 'Jute farmers are using our retting accelerator with great success. The fiber quality has improved and retting time reduced by 30%.' },
        mediaUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Radhika Sharma',
        role: 'employee',
        location: 'Laboratory Technician, Quality Control',
        content: { en: 'Every batch undergoes rigorous testing. Our zero-tolerance policy for contamination ensures farmers get safe and effective products every time.' },
        mediaUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Balaji Krishnan',
        role: 'employee',
        location: 'Supply Chain Manager, Logistics',
        content: { en: 'We ensure timely delivery even to remote areas. Our cold chain logistics maintain product efficacy from factory to farm.' },
        mediaUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    },
    {
        name: 'Sneha Patel',
        role: 'employee',
        location: 'Agronomist, Gujarat',
        content: { en: 'Cotton farmers in Gujarat are achieving better fiber quality with our micronutrient program. The ginning percentage has improved by 3-4%.' },
        mediaUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
        mediaType: 'image',
        rating: 5,
        isFeatured: false
    }
];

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

        // Insert new ones
        await Testimonial.insertMany(testimonials);
        console.log(`Inserted ${testimonials.length} testimonials`);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedTestimonials();
