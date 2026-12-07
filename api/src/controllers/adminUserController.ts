import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import AdminUser from '../models/AdminUser';

// ==========================================
// Admin User Management
// ==========================================

export const getAdminUsers = async (req: Request, res: Response) => {
    try {
        const users = await AdminUser.find().select('-passwordHash');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const createAdminUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body;

        const exists = await AdminUser.findOne({ email });
        if (exists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const user = new AdminUser({
            name,
            email,
            passwordHash,
            role: role || 'editor'
        });

        const createdUser = await user.save();
        
        // Exclude password from response
        const userObj = createdUser.toObject();
        delete (userObj as any).passwordHash;
        
        res.status(201).json(userObj);
    } catch (error) {
        res.status(400).json({ message: (error as Error).message });
    }
};

export const updateAdminUser = async (req: Request, res: Response) => {
    try {
        const { name, email, role, password } = req.body;
        const user = await AdminUser.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.role = role || user.role;

        if (password) {
            const salt = await bcrypt.genSalt(10);
            user.passwordHash = await bcrypt.hash(password, salt);
        }

        const updatedUser = await user.save();
        
        const userObj = updatedUser.toObject();
        delete (userObj as any).passwordHash;

        res.json(userObj);
    } catch (error) {
        res.status(400).json({ message: (error as Error).message });
    }
};

export const deleteAdminUser = async (req: Request, res: Response) => {
    try {
        const userId = req.params.id;
        
        // Prevent deleting oneself
        if ((req as any).user.id === userId) {
            return res.status(400).json({ message: "You cannot delete your own account" });
        }

        const user = await AdminUser.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Prevent deleting the last admin
        if (user.role === 'admin') {
            const adminCount = await AdminUser.countDocuments({ role: 'admin' });
            if (adminCount <= 1) {
                return res.status(400).json({ message: 'Cannot delete the last admin account' });
            }
        }

        await user.deleteOne();
        res.json({ message: 'User removed' });
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};


