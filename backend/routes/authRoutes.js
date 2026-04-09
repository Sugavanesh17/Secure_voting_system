import express from 'express';
import { body, validationResult } from 'express-validator';
import { registerUser, loginUser } from '../controllers/authController.js';

const router = express.Router();

const validateRegistration = [
  body('email').isEmail().withMessage('Please enter a valid email').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters').escape()
];

const checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post('/register', validateRegistration, checkValidation, registerUser);
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty().escape()
], checkValidation, loginUser);

export default router;
