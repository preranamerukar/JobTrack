
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import healthRoutes from './src/routes/health.js';
import authRoutes from './src/routes/authRoutes.js';
import connectDB from './src/config/db.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Existing health route
app.use('/api/health', healthRoutes);

// Authentication routes
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Check JWT secret
    if (!process.env.JWT_SECRET) {
      throw new Error(
        'JWT_SECRET is missing. Add it to server/.env'
      );
    }

    // Connect to MongoDB before starting server
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });

  } catch (error) {
    console.error(
      'Failed to start server:',
      error.message
    );

    process.exit(1);
  }
};

startServer();
