import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Users from './components/Users';
import Settings from './components/Settings';
import { GlobalProvider } from './context/GlobalState';
import { Menu, X } from 'lucide-react';

function App() {
  // 1. AUTH & USER STATE
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('isLoggedIn') === 'true'
  );
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem('currentUser')) || null
  );

  // 2. THEME STATE
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  // 3. NAVIGATION & MOBILE UI STATE
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Dark Mode Side Effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Auth Handlers
  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setCurrentUser(userData);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    setIsMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'users': return <Users />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  // If not logged in, show Login/Register screen
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <GlobalProvider>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        
        {/* RESPONSIVE SIDEBAR */}
        <div className={`
          fixed inset-y-0 left-0 z-50 transform transition duration-200 ease-in-out
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:relative lg:translate-x-0 lg:flex w-64
        `}>
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setIsMenuOpen(false);
            }} 
            onLogout={handleLogout}
            user={currentUser} // Pass user data to Sidebar
          />
        </div>

        {/* Mobile Overlay */}
        {isMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" 
            onClick={() => setIsMenuOpen(false)}
          />
        )}

        <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full">
          <header className="flex justify-between items-center mb-6 md:mb-8">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm text-slate-600 dark:text-slate-300"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              
              <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white capitalize">
                {activeTab} Overview
              </h1>
            </div>
            
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 md:px-4 md:py-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-200 hover:bg-slate-50 transition-all"
            >
              {darkMode ? '☀️' : '🌙'}
              <span className="hidden md:inline ml-2">{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </header>

          <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
            {renderContent()}
          </div>
        </main>
      </div>
    </GlobalProvider>
  );
}

export default App;