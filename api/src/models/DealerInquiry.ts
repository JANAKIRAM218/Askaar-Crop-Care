import mongoose, { Schema, Document } from 'mongoose';

export interface IDealerInquiry extends Document {
    name: string;
    businessName: string;
    phone: string;
    email?: string;
    country: string;
    state: string;
    district: string;
    dealerType: string;
    turnover: string;
    message: string;
    interestedProduct?: string;
    status: 'New Inquiry' | 'Contacted' | 'Follow-Up Required' | 'Deal Finalized / Converted' | 'Closed / Not Interested';
    notes?: string;
    createdAt: Date;
}

const DealerInquirySchema: Schema = new Schema({
    name: { type: String, required: true },
    businessName: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    country: { type: String, required: true },
    state: { type: String, required: true },
    district: { type: String, required: true },
    dealerType: { type: String, required: true },
    turnover: { type: String, required: true },
    message: { type: String, required: true },
    interestedProduct: { type: String },
    status: {
        type: String,
        enum: ['New Inquiry', 'Contacted', 'Follow-Up Required', 'Deal Finalized / Converted', 'Closed / Not Interested'],
        default: 'New Inquiry'
    },
    notes: { type: String }
}, { timestamps: true });
import Activity from './Activity';

DealerInquirySchema.post('save', async function(doc: any, next) {
    try {
        const isNew = this.isNew || doc.createdAt.getTime() === doc.updatedAt.getTime();
        await Activity.create({
            action: isNew ? 'Inquiry Received' : `Inquiry Updated (${doc.status})`,
            targetModel: 'DealerInquiry',
            targetId: doc._id,
            description: `${doc.name} from ${doc.businessName} ${isNew ? 'submitted a new inquiry' : 'inquiry was updated'}.`,
        });
    } catch (error) {
        console.error('Failed to log inquiry activity', error);
    }
    next();
});

export default mongoose.model<IDealerInquiry>('DealerInquiry', DealerInquirySchema);
