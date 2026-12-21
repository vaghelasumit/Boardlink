import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { MongoClient } from 'mongodb';
import { loadConfig } from './config/env.js';
import { getApiHealth, getDbHealthResponse } from './utils/health.js';

// Load and validate environment variables before starting the server
let config;
try {
  config = loadConfig(process.env);
} catch (error) {
  console.error('Configuration error:', error.message);
  process.exit(1);
}

const app = express();

// Security middleware
app.disable('x-powered-by');
app.use(helmet());
app.use(
  cors({
    origin: config.frontendUrl,
    methods: ['GET', 'OPTIONS'],
  }),
);
app.use(express.json({ limit: '10kb' }));

// MongoDB client setup
const mongoClient = new MongoClient(config.mongoUri, {
  serverSelectionTimeoutMS: 3000,
});

let isDbConnected = false;

async function connectToMongo() {
  try {
    await mongoClient.connect();
    await mongoClient.db().command({ ping: 1 });
    isDbConnected = true;
    console.log('Connected to MongoDB successfully.');
  } catch {
    isDbConnected = false;
    console.warn('Could not connect to MongoDB yet. The API will keep running.');
  }
}

async function checkDatabaseConnection() {
  try {
    if (!isDbConnected) {
      await mongoClient.connect();
    }
    await mongoClient.db().command({ ping: 1 });
    isDbConnected = true;
    return true;
  } catch {
    isDbConnected = false;
    return false;
  }
}

// Health check route for the Express API
app.get('/api/health', (_req, res) => {
  res.status(200).json(getApiHealth());
});

// Health check route for MongoDB
app.get('/api/db-health', async (_req, res) => {
  const connected = await checkDatabaseConnection();
  const result = getDbHealthResponse(connected);
  res.status(result.statusCode).json(result.body);
});

// Handle unknown routes
app.use((_req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found.',
  });
});

// Handle request errors without exposing internal details
app.use((err, _req, res, _next) => {
  if (err && err.type === 'entity.parse.failed') {
    res.status(400).json({
      status: 'error',
      message: 'Invalid JSON request body.',
    });
    return;
  }

  if (err && err.type === 'entity.too.large') {
    res.status(413).json({
      status: 'error',
      message: 'Request body is too large.',
    });
    return;
  }

  console.error('Unexpected server error.');
  res.status(500).json({
    status: 'error',
    message: 'Internal server error.',
  });
});

// Start the Express server
const server = app.listen(config.port, () => {
  console.log(`BoardLink API running on http://localhost:${config.port}`);
  connectToMongo();
});

// Gracefully close server and MongoDB on shutdown
let closing = false;

function handleShutdown(signal) {
  if (closing) {
    return;
  }
  closing = true;
  console.log(`Received ${signal}. Closing server...`);

  server.close(async () => {
    try {
      await mongoClient.close();
      console.log('MongoDB connection closed.');
    } catch {
      console.error('Failed to close MongoDB connection cleanly.');
    }
    process.exit(0);
  });
}

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));

