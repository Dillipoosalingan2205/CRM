import { useCallback, useEffect, useState } from 'react';
import { Plus, Search, RefreshCw } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { KpiCards } from './components/KpiCards';
import { ContactsTable } from './components/ContactsTable';
import { ContactModal } from './components/ContactModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { ToastContainer } from './components/Toast';
import { api } from './services/api';
import type {
  Contact,
  ContactFormData,
  ContactStatus,
  DashboardStats,
  ToastMessage,
} from './types/contact';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'contacts'>('dashboard');
  const [dbConnected, setDbConnected] = useState<boolean | null>(null);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactsLoading, setContactsLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ContactStatus | 'all'>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [deletingContact, setDeletingContact] = useState<Contact | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((type: 'success' | 'error', message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const checkHealth = useCallback(async () => {
    try {
      const res = await api.health();
      setDbConnected(res.database === 'connected');
    } catch {
      setDbConnected(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await api.getStats();
      setStats(res.stats);
    } catch (err) {
      addToast('error', err instanceof Error ? err.message : 'Failed to load stats');
    } finally {
      setStatsLoading(false);
    }
  }, [addToast]);

  const fetchContacts = useCallback(async () => {
    setContactsLoading(true);
    try {
      const res = await api.listContacts({ search, status: statusFilter });
      setContacts(res.contacts);
    } catch (err) {
      addToast('error', err instanceof Error ? err.message : 'Failed to load contacts');
    } finally {
      setContactsLoading(false);
    }
  }, [search, statusFilter, addToast]);

  useEffect(() => {
    checkHealth();
    fetchStats();
  }, [checkHealth, fetchStats]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchContacts();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchContacts]);

  const handleSaveContact = async (data: ContactFormData) => {
    setSubmitting(true);
    try {
      if (editingContact) {
        await api.updateContact(editingContact.id, data);
        addToast('success', 'Contact updated successfully.');
      } else {
        await api.createContact(data);
        addToast('success', 'Contact created successfully.');
      }
      setModalOpen(false);
      setEditingContact(null);
      await Promise.all([fetchContacts(), fetchStats()]);
    } catch (err) {
      addToast('error', err instanceof Error ? err.message : 'Failed to save contact');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteContact = async () => {
    if (!deletingContact) return;
    setSubmitting(true);
    try {
      await api.deleteContact(deletingContact.id);
      addToast('success', 'Contact deleted successfully.');
      setDeletingContact(null);
      await Promise.all([fetchContacts(), fetchStats()]);
    } catch (err) {
      addToast('error', err instanceof Error ? err.message : 'Failed to delete contact');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        dbConnected={dbConnected}
      />

      <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'dashboard' ? 'CRM Overview' : 'Contacts Directory'}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage your customer pipeline, leads, and relationships.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                checkHealth();
                fetchStats();
                fetchContacts();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-xs transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              onClick={() => {
                setEditingContact(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Contact
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && <KpiCards stats={stats} loading={statsLoading} />}

        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, or company..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-xs"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ContactStatus | 'all')}
              className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-xs"
            >
              <option value="all">All Statuses</option>
              <option value="lead">Lead</option>
              <option value="active">Active</option>
              <option value="customer">Customer</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <ContactsTable
            contacts={contacts}
            loading={contactsLoading}
            onEdit={(contact) => {
              setEditingContact(contact);
              setModalOpen(true);
            }}
            onDelete={(contact) => setDeletingContact(contact)}
          />
        </section>
      </main>

      <ContactModal
        isOpen={modalOpen}
        contact={editingContact}
        submitting={submitting}
        onClose={() => {
          setModalOpen(false);
          setEditingContact(null);
        }}
        onSubmit={handleSaveContact}
      />

      <DeleteConfirmModal
        contact={deletingContact}
        submitting={submitting}
        onClose={() => setDeletingContact(null)}
        onConfirm={handleDeleteContact}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}
