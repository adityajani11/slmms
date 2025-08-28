import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard(){
  const { user, logout } = useAuth();
  return (
    <div className="p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl">Welcome, {user?.username}</h1>
        <button onClick={logout} className="text-red-600">Logout</button>
      </div>
      <div className="mt-6">
        <p>Role: <b>{user?.role}</b></p>
        <p>From here you'll access Admin / Staff / Student panels based on role</p>
      </div>
    </div>
  );
}
