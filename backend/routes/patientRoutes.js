import express from 'express';
import {
  registerPatient,
  getAllPatients,
  getTodaysPatientsAdmin,
  getTodayPatientsForDoctor,
  getPatientForDoctor,
  addPrescriptionsToPatient
} from '../controllers/patientController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin routes
router.post('/register', protect, restrictTo('admin'), registerPatient);
router.get('/', protect, restrictTo('admin'), getAllPatients);
router.get('/today', protect, restrictTo('admin'), getTodaysPatientsAdmin);

// Doctor routes
router.get('/doctor/today', protect, restrictTo('doctor'), getTodayPatientsForDoctor);
router.get('/doctor/:id', protect, restrictTo('doctor'), getPatientForDoctor);
router.post('/doctor/:id/prescriptions', protect, restrictTo('doctor'), addPrescriptionsToPatient);

export default router;
