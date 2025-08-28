import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';

export default function Standards(){
  const [list, setList] = useState([]);
  const [name,setName] = useState('');
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/standards-list');
      setList(data.standards || data);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(()=>{ fetch(); }, []);

  const create = async () => {
    try {
      await api.post('/standard-create', { name });
      Swal.fire('OK','Created','success');
      setName(''); fetch();
    } catch (err) { Swal.fire('Error', err?.response?.data?.message || 'Failed','error'); }
  };

  const remove = async (id) => {
    await api.delete(`/standard-delete/${id}`);
    fetch();
  };

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Standards</h2>
      <div className="mb-4">
        <input value={name} onChange={e=>setName(e.target.value)} className="p-2 border mr-2" placeholder="New standard" />
        <button onClick={create} className="bg-green-600 text-white px-3 py-1 rounded">Create</button>
      </div>
      <div className="space-y-2">
        {list.map(s => (
          <div key={s._id} className="p-2 border rounded flex justify-between">
            <div>{s.name}</div>
            <div><button onClick={()=>remove(s._id)} className="text-red-600">Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}
