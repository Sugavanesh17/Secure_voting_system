import express from 'express';
import { body, validationResult } from 'express-validator';
import { castVote } from '../controllers/voteController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

const validateVote = [
  body('candidateId').notEmpty().withMessage('Candidate ID is required').escape(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

// POST /api/vote (Protected)
router.post('/', protect, validateVote, castVote);

export default router;
