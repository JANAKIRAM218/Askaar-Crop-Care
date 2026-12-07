import { Request, Response } from 'express';
import Activity from '../models/Activity';

// @desc    Get recent activities
// @route   GET /api/v1/admin/activity
// @access  Private/Admin
export const getActivities = async (req: Request, res: Response) => {
    try {
        const activities = await Activity.find()
            .sort({ createdAt: -1 })
            .limit(20);
            
        res.json(activities);
    } catch (error: any) {
        res.status(500).json({ message: error.message || 'Server error fetching activities' });
    }
};
