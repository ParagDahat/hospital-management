import express from 'express';
import { login, logout, me } from '../controllers/authcontroller.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/login', login);
router.post('/logout', logout);
router.get('/me', protect, me); // returns current user (protected so cookie validated)

export default router;
