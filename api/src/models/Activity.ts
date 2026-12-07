import mongoose, { Schema, Document } from 'mongoose';

export interface IActivity extends Document {
    action: string;
    targetModel: string;
    targetId: mongoose.Types.ObjectId;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

const ActivitySchema: Schema = new Schema(
    {
        action: { type: String, required: true },
        targetModel: { type: String, required: true },
        targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
        description: { type: String, required: true },
    },
    {
        timestamps: true,
    }
);

// Index for efficient querying by date
ActivitySchema.index({ createdAt: -1 });

export default mongoose.model<IActivity>('Activity', ActivitySchema);
