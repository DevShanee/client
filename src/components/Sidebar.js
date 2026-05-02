import React from 'react';
import { LayoutDashboard, Users, Settings, LogOut, TrendingUp } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onLogout, user }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-100 dark:border-slate-700 flex flex-col h-screen sticky top-0 transition-colors">
      {/* Brand Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="bg-pink-500 p-2 rounded-lg">
          <TrendingUp className="text-white" size={20} />
        </div>
        <span className="text-xl font-bold text-slate-800 dark:text-white">MoneyTracker</span>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
              activeTab === item.id
                ? 'bg-pink-50 text-pink-600 font-bold'
                : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/50'
            }`}
          >
            <item.icon size={22} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* User Info & Logout Button */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-700 space-y-3">
        {/* User Badge */}
        <div className="flex items-center gap-3 px-3 py-2 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
          <div className="w-9 h-9 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold text-sm uppercase shadow-sm">
            {user?.username ? user.username.charAt(0) : 'U'}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-bold text-slate-800 dark:text-white truncate">
              {user?.username || 'Guest User'}
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
              {user?.role || 'Member'}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 p-3 text-slate-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 rounded-xl transition-all group"
        >
          <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
          <span className="font-semibold text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;