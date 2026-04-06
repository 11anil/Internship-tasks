import 'dotenv/config'; // Loads variables immediately
import express from 'express';
import cors from 'cors';
import userRoutes from './src/controllers/index.js';
import errorHandler from './src/middleware/error.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// API Routes
app.use('/api/users', userRoutes);

// Basic static route for root
app.get('/', (req, res) => {
  res.send('MinimalBlog API is running...');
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
