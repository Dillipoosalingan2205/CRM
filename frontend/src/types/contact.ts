export type ContactStatus = 'lead' | 'active' | 'inactive' | 'customer';

export interface Contact {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  job_title: string | null;
  status: ContactStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactFormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company: string;
  job_title: string;
  status: ContactStatus;
  notes: string;
}

export interface DashboardStats {
  total_contacts: number;
  leads: number;
  active: number;
  customers: number;
  inactive: number;
  new_this_week: number;
}

export interface ToastMessage {
  id: number;
  type: 'success' | 'error';
  message: string;
}
