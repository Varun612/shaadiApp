// src/components/ProtectedRoute.tsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: JSX.Element;
  allowedRoles?: string[]; //optional role-based access
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { token, loading, user } = useAuth();
  const location = useLocation();

  if(loading) {
    return <div>Loading...</div> //optional can be replaced with a stylish spinner later on
  }
  if(!token || !user) {
    return  <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
  
};

export default ProtectedRoute;
