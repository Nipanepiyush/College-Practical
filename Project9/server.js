import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import studentRoutes from './routes/studentRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/college_practical9';

let lastDbError = '';

// Parse JSON request bodies and serve static frontend files
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Attempt MongoDB connection
async function connectToMongoDB() {
  try {
    lastDbError = '';
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(
      `Connected to MongoDB (${mongoose.connection.name} at ${mongoose.connection.host})`
    );
    return true;
  } catch (err) {
    lastDbError = err.message;
    console.warn(`MongoDB connection failed: ${err.message}`);
    return false;
  }
}

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected.');
});

// Database connection status endpoint
app.get('/api/health', (req, res) => {
  const readyState = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.json({
    status: states[readyState] || 'unknown',
    connected: readyState === 1,
    database: mongoose.connection.name || null,
    host: mongoose.connection.host || null,
    error: readyState === 1 ? null : lastDbError || 'Not connected',
  });
});

// Retry MongoDB connection on demand from the UI
app.post('/api/health/reconnect', async (req, res) => {
  const ok = await connectToMongoDB();
  res.status(ok ? 200 : 503).json({
    connected: ok,
    database: mongoose.connection.name || null,
    error: ok ? null : lastDbError,
  });
});

// Student CRUD API routes
app.use('/api/students', studentRoutes);

// Start Express server and initiate MongoDB connection
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  connectToMongoDB();
});
