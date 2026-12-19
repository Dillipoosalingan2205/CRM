import type { NextFunction, Request, Response } from 'express';
import { pool } from '../db/pool.js';

export async function getDashboardStats(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const statsResult = await pool.query(`
      SELECT
        COUNT(*)::int AS total_contacts,
        COUNT(*) FILTER (WHERE status = 'lead')::int AS leads,
        COUNT(*) FILTER (WHERE status = 'active')::int AS active,
        COUNT(*) FILTER (WHERE status = 'customer')::int AS customers,
        COUNT(*) FILTER (WHERE status = 'inactive')::int AS inactive,
        COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS new_this_week
      FROM contacts
    `);

    const recentResult = await pool.query(`
      SELECT id, first_name, last_name, email, company, status, created_at
      FROM contacts
      ORDER BY created_at DESC, id DESC
      LIMIT 5
    `);

    res.json({
      stats: statsResult.rows[0],
      recent_contacts: recentResult.rows,
    });
  } catch (err) {
    next(err);
  }
}
