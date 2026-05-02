import React, { useState } from 'react';
import { TrendingUp, Lock, User } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Get existing users or empty array
    const users = JSON.parse(localStorage.getItem('family_users')) || [];

    if (isRegistering) {
      // REGISTER LOGIC
      if (users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
        setError('That name is already taken!');
        return;
      }
      const newUser = { username, password, role: users.length === 0 ? 'Admin' : 'Member' };
      localStorage.setItem('family_users', JSON.stringify([...users, newUser]));
      setIsRegistering(false);
      alert('Registration successful! Please log in.');
    } else {
      // LOGIN LOGIC
      const foundUser = users.find(u => u.username === username && u.password === password);
      if (foundUser) {
        onLogin(foundUser); // Pass the user object back to App.js
      } else {
        setError('Invalid name or password');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700 transition-all">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-pink-500 p-4 rounded-2xl mb-4 shadow-lg shadow-pink-500/20">
            <TrendingUp className="text-white" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            {isRegistering ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-center">
            {isRegistering ? 'Register a new family member profile' : 'Log in to manage your money'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nickname / Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-400" size={18} />
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none dark:text-white"
                placeholder="e.g. Shane"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none dark:text-white"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-pink-500 text-white py-3 rounded-xl font-bold hover:bg-pink-600 transition-all active:scale-95 shadow-lg shadow-pink-500/20">
            {isRegistering ? 'Register Family Member' : 'Log In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
            className="text-sm font-semibold text-pink-500 hover:text-pink-600"
          >
            {isRegistering ? 'Already have a profile? Log in' : 'New family member? Register here'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;