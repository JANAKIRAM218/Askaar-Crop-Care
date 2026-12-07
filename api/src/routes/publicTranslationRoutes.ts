import express from 'express';
import { translateText } from '../controllers/publicTranslationController';

const router = express.Router();

router.post('/', translateText);

export default router;
