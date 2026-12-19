import { LayoutDashboard, Users, Sparkles, Database } from 'lucide-react';

interface SidebarProps {
  activeTab: 'dashboard' | 'contacts';
  onTabChange: (tab: 'dashboard' | 'contacts') => void;
  dbConnected: boolean | null;
}

export function Sidebar({ activeTab, onTabChange, dbConnected }: SidebarProps) {
  const navItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'contacts' as const, label: 'Contacts', icon: Users },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-slate-100 flex flex-col shrink-0">
      <div className="px-6 py-5 border-b border-slate-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-500 flex items-center justify-center shadow-sm">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-semibold text-base tracking-tight text-white">PulseCRM</h1>
          <p className="text-xs text-slate-400">Customer Workspace</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-800/70 text-xs">
          <Database className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-slate-300">PostgreSQL:</span>
          <span
            className={`ml-auto font-medium ${
              dbConnected === null
                ? 'text-slate-400'
                : dbConnected
                  ? 'text-emerald-400'
                  : 'text-rose-400'
            }`}
          >
            {dbConnected === null ? 'Checking...' : dbConnected ? 'Connected' : 'Offline'}
          </span>
        </div>
      </div>
    </aside>
  );
}
