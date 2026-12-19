import { z } from 'zod';

export const contactStatusEnum = z.enum(['lead', 'active', 'inactive', 'customer']);
export type ContactStatus = z.infer<typeof contactStatusEnum>;

export const createContactSchema = z.object({
  first_name: z.string().trim().min(1, 'First name is required').max(100),
  last_name: z.string().trim().min(1, 'Last name is required').max(100),
  email: z.string().trim().email('Valid email address is required').max(255).toLowerCase(),
  phone: z.string().trim().max(50).optional().nullable().or(z.literal('')),
  company: z.string().trim().max(150).optional().nullable().or(z.literal('')),
  job_title: z.string().trim().max(150).optional().nullable().or(z.literal('')),
  status: contactStatusEnum.default('lead'),
  notes: z.string().trim().max(2000).optional().nullable().or(z.literal('')),
});

export const updateContactSchema = createContactSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'At least one field must be provided for update' }
);

export const contactIdParamSchema = z.object({
  id: z.coerce.number().int().positive('Contact ID must be a positive integer'),
});

export const listContactsQuerySchema = z.object({
  search: z.string().trim().optional(),
  status: z.union([contactStatusEnum, z.literal('all')]).optional().default('all'),
});
