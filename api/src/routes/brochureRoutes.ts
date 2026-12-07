import express from 'express';
import { getBrochures, createBrochure, deleteBrochure, updateBrochure } from '../controllers/brochureController';
import { protect, admin } from '../middlewares/auth';

const router = express.Router();

router.get('/', getBrochures);
router.post('/', protect, admin, createBrochure);
router.delete('/:id', protect, admin, deleteBrochure);
router.put('/:id', protect, admin, updateBrochure);

export default router;
