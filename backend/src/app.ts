import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { pool } from './db/pool.js';
import { errorHandler } from './middleware/errorHandler.js';
import contactRoutes from './routes/contact.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';

const app = express();

const allowedOrigins = env.corsOrigin
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (
        allowedOrigins.includes(origin) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)
      ) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());

// CRM backend homepage
app.get('/', (_req, res) => {
  res.status(200).json({
    message: 'CRM Backend API is running successfully!',
    status: 'ok',
    endpoints: {
      health: '/api/health',
      contacts: '/api/contacts',
      dashboard: '/api/dashboard/stats',
    },
  });
});

// Database health check
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');

    res.json({
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      timestamp: new Date().toISOString(),
      message:
        err instanceof Error
          ? err.message
          : 'Database connection failed',
    });
  }
});

// CRM API routes
app.use('/api/contacts', contactRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Handle unknown routes
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Central error handler
app.use(errorHandler);

export default app;
