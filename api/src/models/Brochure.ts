import mongoose, { Document, Schema } from 'mongoose';

export interface IBrochure extends Document {
    title: string;
    description?: string;
    fileUrl: string;
    thumbnailUrl?: string;
    type: 'drive' | 'upload';
    createdAt: Date;
    updatedAt: Date;
}

const BrochureSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        fileUrl: { type: String, required: true },
        thumbnailUrl: { type: String },
        type: { type: String, enum: ['drive', 'upload'], default: 'upload' },
    },
    { timestamps: true }
);

export default mongoose.model<IBrochure>('Brochure', BrochureSchema);
