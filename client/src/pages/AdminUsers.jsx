import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

export default function AdminUsers(){
  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(false);
  const nav = useNavigate();

  const fetch = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/users-list');
      setUsers(data.users || data); // support different shapes
    } catch (err) { console.error(err); Swal.fire('Error','Could not load users','error'); }
    setLoading(false);
  };

  useEffect(()=>{ fetch(); }, []);

  const toggleDisable = async (u) => {
    try {
      await api.put(`/user-update/${u._id}`, { disabled: !u.disabled });
      Swal.fire('OK','Updated','success');
      fetch();
    } catch (err) { Swal.fire('Error','Failed','error'); }
  };

  const editUser = (u) => nav(`/admin/user-edit/${u._id}`);

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Manage Users</h2>
      <div className="space-y-3">
        {users.map(u => (
          <div key={u._id} className="p-3 border rounded flex justify-between items-center">
            <div>
              <div className="font-medium">{u.fullName || u.username}</div>
              <div className="text-sm text-gray-600">Role: {u.role} | Disabled: {u.disabled ? 'Yes' : 'No'}</div>
            </div>
            <div>
              <button onClick={()=>toggleDisable(u)} className="mr-2 text-sm">{u.disabled ? 'Enable' : 'Disable'}</button>
              <button onClick={()=>editUser(u)} className="text-sm text-blue-600">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
