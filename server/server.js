import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoutes from './src/routes/health.js';
import authRoutes from './src/routes/authRoutes.js';
import jobRoutes from './src/routes/jobRoutes.js'; // NEW in Phase 4
import connectDB from './src/config/db.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes); // NEW in Phase 4

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Stop early with a clear message if the JWT secret is missing
    if (!process.env.JWT_SECRET) {
      throw new Error(
        'JWT_SECRET is missing. Add it to server/.env (see .env.example).'
      );
    }

    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();