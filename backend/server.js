import 'dotenv/config'; // Loads variables immediately
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import userRoutes from './controllers/index.js';
import errorHandler from './middleware/error.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Basic rate limiter for all routes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

// Stricter rate limiter for auth routes (signup/login)
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 20, // Limit each IP to 20 requests (signup/login) per hour
  message: 'Too many authentication attempts, please try again after an hour',
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

// Middleware
app.use(helmet()); // Sets various security headers
app.use(cookieParser()); // Parses cookies

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json()); // Parses incoming JSON requests
app.use(limiter); // Apply rate limiter to all routes

// API Routes
app.use('/api/users/login', authLimiter); // Apply stricter limiter to login
app.use('/api/users/signup', authLimiter); // Apply stricter limiter to signup
app.use('/api/users', userRoutes);

// Basic static route for root
app.get('/', (req, res) => {
  res.send('MinimalBlog API is running (Secured)...');
});

// Basic health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Backend is running successfully.' });
});

// Catch-all Error Handling Middleware (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
