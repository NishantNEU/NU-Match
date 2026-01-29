import express from 'express';
import { getQuestions, submitAnswers, getUserAnswers } from '../controllers/questions.controller.js';
import { authenticate, requireVerified, requireCompleteProfile } from '../middleware/auth.js';

const router = express.Router();

// All routes require: auth + verified + complete profile
router.use(authenticate, requireVerified, requireCompleteProfile);

router.get('/', getQuestions);
router.post('/submit', submitAnswers);
router.get('/my-answers', getUserAnswers);

export default router;