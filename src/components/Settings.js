import React from 'react';

const Settings = () => {
  return (
    <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-bold mb-4 dark:text-white">Profile Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-500 mb-1">Display Name</label>
            <input type="text" placeholder="Shane" className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white" />
          </div>
          <button className="bg-pink-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-pink-600 transition-all">Save Changes</button>
        </div>
      </div>

      <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-2xl border border-red-100 dark:border-red-900/20">
        <h3 className="text-lg font-bold text-red-600 mb-2">Danger Zone</h3>
        <p className="text-sm text-red-500 mb-4">This will permanently delete all transaction history.</p>
        <button className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition-all">Clear All Data</button>
      </div>
    </div>
  );
};

export default Settings;