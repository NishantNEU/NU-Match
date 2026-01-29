import express from 'express';
import { signup, login, verifyEmail, getMe } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.js';
import { validateSignup } from '../middleware/validators.js';

const router = express.Router();

router.post('/signup', validateSignup, signup);
router.post('/login', login);
router.get('/verify-email', verifyEmail);
router.get('/me', authenticate, getMe);

export default router;