import type { NextFunction, Request, Response } from 'express';
import { pool } from '../db/pool.js';
import { AppError } from '../middleware/errorHandler.js';
import {
  contactIdParamSchema,
  createContactSchema,
  listContactsQuerySchema,
  updateContactSchema,
} from '../validators/contact.validator.js';

function normalizeOptional(value: string | null | undefined): string | null {
  if (value === undefined || value === null || value === '') {
    return null;
  }
  return value;
}

export async function listContacts(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { search, status } = listContactsQuerySchema.parse(req.query);

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (status && status !== 'all') {
      params.push(status);
      conditions.push(`status = $${params.length}`);
    }

    if (search) {
      params.push(`%${search}%`);
      const idx = params.length;
      conditions.push(
        `(first_name ILIKE $${idx} OR last_name ILIKE $${idx} OR email ILIKE $${idx} OR COALESCE(company, '') ILIKE $${idx})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const query = `
      SELECT id, first_name, last_name, email, phone, company, job_title, status, notes, created_at, updated_at
      FROM contacts
      ${whereClause}
      ORDER BY created_at DESC, id DESC
    `;

    const result = await pool.query(query, params);
    res.json({ contacts: result.rows, total: result.rowCount ?? 0 });
  } catch (err) {
    next(err);
  }
}

export async function getContactById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = contactIdParamSchema.parse(req.params);
    const result = await pool.query(
      `SELECT id, first_name, last_name, email, phone, company, job_title, status, notes, created_at, updated_at
       FROM contacts
       WHERE id = $1`,
      [id]
    );

    if (result.rowCount === 0) {
      throw new AppError(404, 'Contact not found');
    }

    res.json({ contact: result.rows[0] });
  } catch (err) {
    next(err);
  }
}

export async function createContact(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const data = createContactSchema.parse(req.body);

    const result = await pool.query(
      `INSERT INTO contacts (first_name, last_name, email, phone, company, job_title, status, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, first_name, last_name, email, phone, company, job_title, status, notes, created_at, updated_at`,
      [
        data.first_name,
        data.last_name,
        data.email,
        normalizeOptional(data.phone),
        normalizeOptional(data.company),
        normalizeOptional(data.job_title),
        data.status,
        normalizeOptional(data.notes),
      ]
    );

    res.status(201).json({ contact: result.rows[0] });
  } catch (err) {
    next(err);
  }
}

export async function updateContact(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = contactIdParamSchema.parse(req.params);
    const data = updateContactSchema.parse(req.body);

    const fields: string[] = [];
    const values: unknown[] = [];

    const fieldMap: Array<[keyof typeof data, string, boolean]> = [
      ['first_name', 'first_name', false],
      ['last_name', 'last_name', false],
      ['email', 'email', false],
      ['phone', 'phone', true],
      ['company', 'company', true],
      ['job_title', 'job_title', true],
      ['status', 'status', false],
      ['notes', 'notes', true],
    ];

    for (const [key, column, optional] of fieldMap) {
      if (data[key] !== undefined) {
        values.push(optional ? normalizeOptional(data[key] as string | null) : data[key]);
        fields.push(`${column} = $${values.length}`);
      }
    }

    fields.push('updated_at = NOW()');
    values.push(id);

    const result = await pool.query(
      `UPDATE contacts
       SET ${fields.join(', ')}
       WHERE id = $${values.length}
       RETURNING id, first_name, last_name, email, phone, company, job_title, status, notes, created_at, updated_at`,
      values
    );

    if (result.rowCount === 0) {
      throw new AppError(404, 'Contact not found');
    }

    res.json({ contact: result.rows[0] });
  } catch (err) {
    next(err);
  }
}

export async function deleteContact(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = contactIdParamSchema.parse(req.params);
    const result = await pool.query(
      `DELETE FROM contacts WHERE id = $1 RETURNING id`,
      [id]
    );

    if (result.rowCount === 0) {
      throw new AppError(404, 'Contact not found');
    }

    res.json({ message: 'Contact deleted successfully', id });
  } catch (err) {
    next(err);
  }
}
