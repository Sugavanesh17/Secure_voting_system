import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import connectDB from './config/db.js';

dotenv.config();
connectDB();

const app = express();

// Security Middlewares
app.use(helmet()); // Secure HTTP Headers
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true })); // CORS setup
app.use(express.json({ limit: '10kb' })); // Body parser limit to 10kb to prevent DOS

// Rate Limiting to prevent brute-force and DOS
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, 
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again in an hour!'
});
app.use('/api', limiter);

// Basic Route for testing
app.get('/', (req, res) => {
  res.send('Secure Voting API is running...');
});

import authRoutes from './routes/authRoutes.js';
import voteRoutes from './routes/voteRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

app.use('/api/auth', authRoutes);
app.use('/api/vote', voteRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
