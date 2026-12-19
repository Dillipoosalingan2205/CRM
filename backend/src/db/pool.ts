import { Pool } from 'pg';
import { env } from '../config/env.js';

const requiresSsl =
  env.databaseUrl.includes('sslmode=require') || env.nodeEnv === 'production';

export const pool = new Pool({
  connectionString: env.databaseUrl || undefined,
  ssl: requiresSsl ? { rejectUnauthorized: false } : undefined,
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err);
});
