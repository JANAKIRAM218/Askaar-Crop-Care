import { Request, Response } from 'express';
import Testimonial from '../models/Testimonial';

export const getTestimonials = async (req: Request, res: Response) => {
    try {
        const { role, sortDirection } = req.query;
        const query = role ? { role } : {};
        const sortOrder = sortDirection === 'asc' ? 1 : -1;
        const testimonials = await Testimonial.find(query).sort({ createdAt: sortOrder });
        res.json(testimonials);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const createTestimonial = async (req: Request, res: Response) => {
    try {
        const { name, role, location, content, mediaUrl, mediaType, rating, isFeatured } = req.body;
        const newTestimonial = new Testimonial({
            name,
            role,
            location,
            content,
            mediaUrl,
            mediaType,
            rating,
            isFeatured,
        });
        await newTestimonial.save();
        res.status(201).json(newTestimonial);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const updateTestimonial = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updatedTestimonial = await Testimonial.findByIdAndUpdate(id, req.body, { new: true });
        res.json(updatedTestimonial);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const deleteTestimonial = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await Testimonial.findByIdAndDelete(id);
        res.json({ message: 'Testimonial deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};
