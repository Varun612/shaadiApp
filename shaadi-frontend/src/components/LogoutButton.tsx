// src/components/LogoutButton.tsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  if(!user) return null;

  return (
    <div className="d-flex align-items-center gap-2">
      <span className="text-muted">Welcome, {user.name} ({user.role})</span>
      <button onClick={handleLogout} className="btn btn-danger btn-sm">
        Logout
      </button>
    </div>
  );
};

export default LogoutButton;