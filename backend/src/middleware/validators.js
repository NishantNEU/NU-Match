import { body, validationResult } from 'express-validator';

export const validateSignup = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .custom((value) => {
      if (!value.endsWith('@northeastern.edu')) {
        throw new Error('Only @northeastern.edu emails are allowed');
      }
      return true;
    }),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain uppercase, lowercase, and number'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export const validateProfile = [
  body('name').trim().notEmpty().isLength({ min: 2, max: 100 }),
  body('gender').isIn(['male', 'female', 'non-binary', 'prefer-not-to-say']),
  body('preferredGenders').isArray({ min: 1 }),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];