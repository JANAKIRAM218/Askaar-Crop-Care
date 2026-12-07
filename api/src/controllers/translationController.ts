import { Request, Response } from 'express';
import { translationService } from '../services/translationService';

export const translateText = async (req: Request, res: Response) => {
    try {
        const { text, targetLangs } = req.body;

        if (!text) {
            return res.status(400).json({ message: 'Text is required' });
        }

        const translations = await translationService.translateText(text, targetLangs);
        res.status(200).json(translations);
    } catch (error) {
        console.error('Translation Error:', error);
        res.status(500).json({ message: 'Translation failed' });
    }
};
