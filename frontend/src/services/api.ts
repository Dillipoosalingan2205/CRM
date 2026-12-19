import type { Contact, ContactFormData, ContactStatus, DashboardStats } from '../types/contact';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      data?.details?.[0]?.message || data?.error || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  health: () => request<{ status: string; database: string }>('/health'),

  getStats: () =>
    request<{ stats: DashboardStats; recent_contacts: Contact[] }>('/dashboard/stats'),

  listContacts: (params?: { search?: string; status?: ContactStatus | 'all' }) => {
    const query = new URLSearchParams();
    if (params?.search?.trim()) query.set('search', params.search.trim());
    if (params?.status && params.status !== 'all') query.set('status', params.status);
    const qs = query.toString();
    return request<{ contacts: Contact[]; total: number }>(
      `/contacts${qs ? `?${qs}` : ''}`
    );
  },

  getContact: (id: number) => request<{ contact: Contact }>(`/contacts/${id}`),

  createContact: (payload: ContactFormData) =>
    request<{ contact: Contact }>('/contacts', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateContact: (id: number, payload: Partial<ContactFormData>) =>
    request<{ contact: Contact }>(`/contacts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteContact: (id: number) =>
    request<{ message: string; id: number }>(`/contacts/${id}`, {
      method: 'DELETE',
    }),
};
