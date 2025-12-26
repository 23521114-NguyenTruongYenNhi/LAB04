import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export const ProtectedRoute = () => {
  const { isAuthenticated } = useContext(AuthContext);
  // Section 5.3: Pattern using Outlet and Navigate
  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
};