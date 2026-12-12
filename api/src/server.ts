import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { connectDB } from './config/db';
import routes from './routes';

dotenv.config({ path: path.join(__dirname, '../../.env') });

connectDB();

const app = express();

app.use(cors({
    origin: [
        'https://askaar-crop-care.vercel.app',
        'https://askaar-crop-care-admin-peach.vercel.app',
        'https://askaar-crop-care-web.vercel.app',
        'https://askaar-crop-care-admin.vercel.app',
        'https://askaarcropcare.in',
        'https://www.askaarcropcare.in',
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3002',
        'http://localhost:3003'
    ],
    credentials: true
}));
app.use(express.json());

// Serve static files (uploads)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/v1', routes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || process.env.API_PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
