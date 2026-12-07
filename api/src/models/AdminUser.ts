import mongoose, { Schema, Document } from 'mongoose';

export interface IAdminUser extends Document {
    name: string;
    email: string;
    passwordHash: string;
    role: 'admin' | 'editor';
    lastLogin?: Date;
}

const AdminUserSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'editor'], default: 'editor' },
    lastLogin: Date
}, { timestamps: true });

export default mongoose.model<IAdminUser>('AdminUser', AdminUserSchema);
