import express from 'express';
import { protect, restrictTo } from '../middleware/authMiddleware.js';
import { createDoctor, getDoctors } from '../controllers/doctorController.js';

const router = express.Router();

router.post('/', protect, restrictTo('admin'), createDoctor);
router.get('/', protect, restrictTo('admin'), getDoctors);

export default router;
