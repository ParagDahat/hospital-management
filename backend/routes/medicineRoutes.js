import express from 'express';
import { protect, restrictTo } from '../middleware/authMiddleware.js';
import { addMedicine, getMedicines } from '../controllers/medicineController.js';

const router = express.Router();

router.post('/', protect, restrictTo('admin'), addMedicine);
router.get('/', protect, getMedicines); // doctors and admin can fetch meds

export default router;
