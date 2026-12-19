import { Users, UserPlus, UserCheck, Briefcase } from 'lucide-react';
import type { DashboardStats } from '../types/contact';

interface KpiCardsProps {
  stats: DashboardStats | null;
  loading: boolean;
}

export function KpiCards({ stats, loading }: KpiCardsProps) {
  const cards = [
    {
      label: 'Total Contacts',
      value: stats?.total_contacts ?? 0,
      icon: Users,
      accent: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Active Leads',
      value: stats?.leads ?? 0,
      icon: UserPlus,
      accent: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Customers',
      value: stats?.customers ?? 0,
      icon: UserCheck,
      accent: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'New This Week',
      value: stats?.new_this_week ?? 0,
      icon: Briefcase,
      accent: 'bg-sky-50 text-sky-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              {loading ? (
                <div className="h-8 w-16 bg-slate-200 animate-pulse rounded mt-1.5" />
              ) : (
                <p className="text-2xl font-bold text-slate-900 mt-1">{card.value}</p>
              )}
            </div>
            <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${card.accent}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
