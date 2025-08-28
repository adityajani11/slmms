import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';

export default function UserEdit(){
  const { id } = useParams();
  const nav = useNavigate();
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/user-detail/${id}`);
      setUser(data.user || data);
    } catch (err) { Swal.fire('Error','Not found','error'); nav(-1); }
    setLoading(false);
  };

  useEffect(()=>{ if (id) fetch(); }, [id]);

  const save = async () => {
    try {
      await api.put(`/user-update/${id}`, user);
      Swal.fire('OK','Saved','success');
      nav('/admin/users');
    } catch (err) { Swal.fire('Error','Save failed','error'); }
  };

  if (loading || !user) return <Loader />;

  return (
    <div className="p-6 max-w-xl">
      <h2 className="text-xl mb-4">Edit User</h2>
      <div className="space-y-3 bg-white p-4 rounded">
        <input value={user.fullName||''} onChange={e=>setUser({...user, fullName:e.target.value})} className="w-full p-2 border" placeholder="Full name" />
        <select value={user.role} onChange={e=>setUser({...user, role:e.target.value})} className="p-2 border">
          <option value="student">Student</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={user.disabled} onChange={e=>setUser({...user, disabled:e.target.checked})} /> Disabled
        </label>
        <div>
          <button onClick={save} className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
        </div>
      </div>
    </div>
  );
}
