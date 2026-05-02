import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { users, currentUser, setCurrentUser, addUser } = useContext(GlobalContext);

  const handleAddUser = () => {
    const name = prompt("Enter new user name:");
    if (name) addUser(name);
  };

  return (
    <nav className="navbar">
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span><span className="bar"></span><span className="bar"></span>
      </div>

      <div className={`nav-menu ${isOpen ? "active" : ""}`}>
        <h3>Switch User</h3>
        <ul>
          {users.map(user => (
            <li key={user} 
                onClick={() => { setCurrentUser(user); setIsOpen(false); }}
                style={{ fontWeight: user === currentUser ? 'bold' : 'normal' }}>
              {user} {user === currentUser && "✓"}
            </li>
          ))}
          <li onClick={handleAddUser} style={{color: 'var(--primary-pink)'}}>+ Add New User</li>
        </ul>
      </div>
    </nav>
  );
};