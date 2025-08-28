import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  return (
    <nav className="bg-white shadow p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div>
          <Link to="/" className="font-bold text-lg">KSS SLMMS</Link>
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-gray-700">Hi, {user.fullName || user.email}</span>
              <Link to="/dashboard" className="text-sm">Dashboard</Link>
              <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
