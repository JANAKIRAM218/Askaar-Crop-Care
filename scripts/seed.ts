const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

// Import models using require. 
// Note: We need to point to the .ts files if running with ts-node, 
// but ts-node should handle the compilation on the fly.
// If that fails, we might need to point to src explicitly.
const AdminUser = require('../api/src/models/AdminUser').default;
const Product = require('../api/src/models/Product').default;

const seed = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is not defined in .env');
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Clear existing data
        await AdminUser.deleteMany({});
        await Product.deleteMany({});

        // Create Admin User
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash('Admin@123', salt);

        await AdminUser.create({
            name: 'Super Admin',
            email: 'admin@askaar.com',
            passwordHash,
            role: 'admin',
        });
        console.log('Admin user created');

        // Create Sample Product
        await Product.create({
            name: { en: 'Oxyzen' },
            slug: 'oxyzen',
            category: 'Growth Promoter',
            shortDescription: { en: 'Premium plant growth promoter for higher yields.' },
            fullDescription: { en: '<p>Oxyzen is a scientifically formulated growth promoter...</p>' },
            dosage: { en: '2ml per liter of water' },
            benefits: { en: ['Increases yield', 'Improves root development', 'Enhances nutrient uptake'] },
            usageInstructions: { en: 'Spray during early morning or late evening.' },
            images: [{ url: 'https://placehold.co/600x400', alt: 'Oxyzen Bottle' }],
            availableSizes: ['100ml', '250ml', '500ml', '1L'],
            seo: {
                metaTitle: 'Oxyzen - Growth Promoter',
                metaDescription: 'Buy Oxyzen growth promoter for better crops.',
                ogImage: 'https://placehold.co/600x400',
            },
        });
        console.log('Sample product created');

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seed();
