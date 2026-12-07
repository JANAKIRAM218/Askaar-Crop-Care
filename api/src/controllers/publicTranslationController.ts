import { Request, Response } from 'express';
import { openAIService } from '../services/OpenAIService';

export const translateText = async (req: Request, res: Response) => {
    try {
        const { text, target } = req.body;

        if (!text || !target) {
            return res.status(400).json({ error: "Text and target language are required" });
        }

        const translated = await openAIService.translateText(text, target);

        res.json({
            translated: translated
        });
    } catch (err: any) {
        console.error("Translation Controller Error:", err);
        res.status(500).json({ error: err.message });
    }
};
