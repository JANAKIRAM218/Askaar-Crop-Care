const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// ⚠️ IMPORTANT: Provide your REAL MongoDB Atlas Connection String and Admin Credentials via environment variables
const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("ERROR: MONGODB_URI, ADMIN_EMAIL, and ADMIN_PASSWORD must be set in environment variables.");
    process.exit(1);
}

const seedAdmin = async () => {
    try {
        console.log('Connecting to MongoDB Atlas...');
        await mongoose.connect(MONGODB_URI);
        console.log('Connected!');

        // Define simple schema to check/create user
        // We do this to avoid TS complication and just use raw mongoose
        const adminUserSchema = new mongoose.Schema({
            name: { type: String, required: true },
            email: { type: String, required: true, unique: true },
            passwordHash: { type: String, required: true },
            role: { type: String, enum: ['admin', 'editor'], default: 'admin' },
            lastLogin: { type: Date },
        }, { timestamps: true });

        // Use existing model or define new one
        const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', adminUserSchema);

        const email = ADMIN_EMAIL;
        const password = ADMIN_PASSWORD;

        // Check if exists
        const existingAdmin = await AdminUser.findOne({ email });

        if (existingAdmin) {
            console.log('Admin user already exists. Updating password...');
            const salt = await bcrypt.genSalt(10);
            existingAdmin.passwordHash = await bcrypt.hash(password, salt);
            await existingAdmin.save();
            console.log('✅ Admin password updated!');
        } else {
            console.log('Creating new admin user...');
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(password, salt);

            await AdminUser.create({
                name: "Admin",
                email,
                passwordHash,
                role: 'admin'
            });
            console.log('✅ Admin user created successfully!');
        }

        console.log(`\nLogin with:\nEmail: ${email}\nPassword: ${password}`);

        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();
