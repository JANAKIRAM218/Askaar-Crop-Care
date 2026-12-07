import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
    name: { en: string; te?: string; hi?: string; kn?: string };
    slug: string;
    category: string;
    shortDescription: { en: string; te?: string; hi?: string; kn?: string };
    fullDescription: { en: string; te?: string; hi?: string; kn?: string };
    dosage: { en: string; te?: string; hi?: string; kn?: string };
    benefits: { en: string[]; te?: string[]; hi?: string[]; kn?: string[] };
    usageInstructions: { en: string; te?: string; hi?: string; kn?: string };
    images: { url: string; alt: string }[];
    brochureUrl?: string;
    isoCertified: boolean;
    availableSizes: string[];
    testimonials: any[]; // Using any to avoid importing Reference type right now, or string[]
    targetCrops: { en: string[]; te?: string[]; hi?: string[]; kn?: string[] };
    seo: { metaTitle: string; metaDescription: string; ogImage: string };
    qrCodeUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema: Schema = new Schema({
    name: {
        en: { type: String, required: true },
        te: String,
        hi: String,
        kn: String
    },
    slug: { type: String, unique: true, required: true },
    category: { type: String, required: true },
    shortDescription: { en: String, te: String, hi: String, kn: String },
    fullDescription: { en: String, te: String, hi: String, kn: String },
    dosage: { en: String, te: String, hi: String, kn: String },
    benefits: {
        en: [String],
        te: [String],
        hi: [String],
        kn: [String]
    },
    usageInstructions: { en: String, te: String, hi: String, kn: String },
    images: [{ url: String, alt: String }],
    brochureUrl: String,
    isoCertified: { type: Boolean, default: false },
    availableSizes: [String],
    testimonials: [{ type: Schema.Types.ObjectId, ref: 'Testimonial' }],
    targetCrops: {
        en: [String],
        te: [String],
        hi: [String],
        kn: [String]
    },
    seo: { metaTitle: String, metaDescription: String, ogImage: String },
    qrCodeUrl: String
}, { timestamps: true });

import Activity from './Activity';

// Optimize query performance
ProductSchema.index({ category: 1 });
ProductSchema.index({ slug: 1 });
ProductSchema.index({ 'name.en': 1 });

ProductSchema.post('save', async function(doc: any, next) {
    try {
        const isNew = this.isNew || doc.createdAt.getTime() === doc.updatedAt.getTime();
        await Activity.create({
            action: isNew ? 'Product Created' : 'Product Updated',
            targetModel: 'Product',
            targetId: doc._id,
            description: `${doc.name?.en} was ${isNew ? 'added to' : 'updated in'} inventory.`,
        });
    } catch (error) {
        console.error('Failed to log product activity', error);
    }
    next();
});

ProductSchema.post('deleteOne', { document: true, query: false }, async function(doc: any, next) {
    try {
        await Activity.create({
            action: 'Product Deleted',
            targetModel: 'Product',
            targetId: doc._id,
            description: `${doc.name?.en} was removed from inventory.`,
        });
    } catch (error) {
        console.error('Failed to log product deletion activity', error);
    }
    next();
});

export default mongoose.model<IProduct>('Product', ProductSchema);
