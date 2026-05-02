import React, { useState, useEffect } from 'react';
import { User, Shield, Circle } from 'lucide-react';

const Users = () => {
  const [familyMembers, setFamilyMembers] = useState([]);

  useEffect(() => {
    // Fetch the real list of registered users
    const users = JSON.parse(localStorage.getItem('family_users')) || [];
    setFamilyMembers(users);
  }, []);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-50 dark:border-slate-700">
            <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Name</th>
            <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Role</th>
            <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
          {familyMembers.length > 0 ? (
            familyMembers.map((member, index) => (
              <tr key={index} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 font-bold uppercase">
                      {member.username.charAt(0)}
                    </div>
                    <span className="font-bold text-slate-700 dark:text-white">{member.username}</span>
                  </div>
                </td>
                <td className="p-6">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Shield size={16} className="text-pink-500" />
                    <span className="text-sm">{member.role}</span>
                  </div>
                </td>
                <td className="p-6">
                  <div className="flex items-center gap-2 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-full w-fit">
                    <Circle size={8} fill="currentColor" />
                    <span className="text-xs font-bold">Registered</span>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="p-12 text-center text-slate-400">
                No other family members found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Users;