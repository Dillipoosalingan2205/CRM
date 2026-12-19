import { pool } from './pool.js';
import { env } from '../config/env.js';

const migrationSql = `
CREATE TABLE IF NOT EXISTS contacts (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(50),
  company VARCHAR(150),
  job_title VARCHAR(150),
  status VARCHAR(20) NOT NULL DEFAULT 'lead'
    CHECK (status IN ('lead', 'active', 'inactive', 'customer')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contacts_status ON contacts (status);
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts (created_at DESC);
`;

async function migrate() {
  if (!env.databaseUrl) {
    console.error('DATABASE_URL is not set. Please configure backend/.env first.');
    process.exit(1);
  }

  console.log('Running database migration...');
  await pool.query(migrationSql);
  console.log('Migration completed successfully: contacts table is ready.');
  await pool.end();
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
