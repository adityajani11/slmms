import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Loader from './Loader';

export default function ProtectedRoute({ children, roles = [] }) {
  const { user, loadingAuth } = useContext(AuthContext);
  if (loadingAuth) return <Loader />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles.length && !roles.includes(user.role)) {
    return <div className="p-6">You do not have permission to view this page.</div>;
  }
  return children;
}
