import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser';

const generateTokens = (id: string, role: string) => {
    const accessToken = jwt.sign(
        { id, role },
        process.env.JWT_ACCESS_SECRET || 'default-secret',
        { expiresIn: '7d' } as any
    );
    const refreshToken = jwt.sign(
        { id },
        process.env.JWT_REFRESH_SECRET || 'default-refresh-secret',
        { expiresIn: '7d' } as any
    );
    return { accessToken, refreshToken };
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        const user = await AdminUser.findOne({ email });

        if (user && (await bcrypt.compare(password, user.passwordHash))) {
            const tokens = generateTokens(user._id.toString(), user.role);

            // Update last login
            user.lastLogin = new Date();
            await user.save();

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                ...tokens,
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const refresh = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(401).json({ message: 'No refresh token' });
    }

    try {
        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET || 'default-refresh-secret'
        ) as any;
        const user = await AdminUser.findById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        const tokens = generateTokens(user._id.toString(), user.role);
        res.json(tokens);
    } catch (error) {
        res.status(401).json({ message: 'Invalid refresh token' });
    }
};
