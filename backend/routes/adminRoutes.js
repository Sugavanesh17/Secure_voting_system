import express from 'express';
import { getResults } from '../controllers/adminController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// GET /api/admin/results (Protected & Admin Only)
router.get('/results', protect, admin, getResults);

export default router;
