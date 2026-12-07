import { Request, Response } from 'express';
import Brochure from '../models/Brochure';

export const getBrochures = async (req: Request, res: Response) => {
    try {
        const brochures = await Brochure.find().sort({ createdAt: -1 });
        res.json(brochures);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const createBrochure = async (req: Request, res: Response) => {
    try {
        const { title, description, fileUrl, thumbnailUrl, type } = req.body;
        const newBrochure = new Brochure({
            title,
            description,
            fileUrl,
            thumbnailUrl,
            type,
        });
        await newBrochure.save();
        res.status(201).json(newBrochure);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const deleteBrochure = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await Brochure.findByIdAndDelete(id);
        res.json({ message: 'Brochure deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const updateBrochure = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, fileUrl, type } = req.body;
        const updatedBrochure = await Brochure.findByIdAndUpdate(
            id,
            { title, description, fileUrl, type },
            { new: true, runValidators: true }
        );
        if (!updatedBrochure) {
            return res.status(404).json({ message: 'Brochure not found' });
        }
        res.json(updatedBrochure);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};
