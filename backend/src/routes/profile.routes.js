import express from 'express';
import { createProfile, getProfile, updateProfile } from '../controllers/profile.controller.js';
import { authenticate, requireVerified } from '../middleware/auth.js';
import { validateProfile } from '../middleware/validators.js';

const router = express.Router();

// All routes require authentication + verified email
router.use(authenticate, requireVerified);

router.post('/', validateProfile, createProfile);
router.get('/', getProfile);
router.put('/', validateProfile, updateProfile);

export default router;