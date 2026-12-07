import mongoose, { Document, Schema } from 'mongoose';

export interface ITestimonial extends Document {
    name: string;
    role: 'farmer' | 'dealer' | 'employee'; // employee for field reports
    location?: string;
    content: {
        en: string;
        te?: string;
        hi?: string;
        kn?: string;
    };
    mediaUrl?: string; // Image or Video URL
    mediaType?: 'image' | 'video';
    rating?: number;
    isFeatured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const TestimonialSchema: Schema = new Schema(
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
import Activity from './Activity';

TestimonialSchema.post('save', async function(doc: any, next) {
    try {
        const isNew = this.isNew || doc.createdAt.getTime() === doc.updatedAt.getTime();
        await Activity.create({
            action: isNew ? 'Testimonial Added' : 'Testimonial Updated',
            targetModel: 'Testimonial',
            targetId: doc._id,
            description: `A ${doc.role} testimonial from ${doc.name} was ${isNew ? 'added' : 'updated'}.`,
        });
    } catch (error) {
        console.error('Failed to log testimonial activity', error);
    }
    next();
});

TestimonialSchema.post('deleteOne', { document: true, query: false }, async function(doc, next) {
    try {
        await Activity.create({
            action: 'Testimonial Deleted',
            targetModel: 'Testimonial',
            targetId: doc._id,
            description: `A ${doc.role} testimonial from ${doc.name} was removed.`,
        });
    } catch (error) {
        console.error('Failed to log testimonial deletion activity', error);
    }
    next();
});

export default mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);
