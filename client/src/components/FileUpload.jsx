import React, { useState } from 'react';
import api from '../services/api';
import Swal from 'sweetalert2';
import Loader from './Loader';

export default function FileUpload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const upload = async () => {
    if (!file) return Swal.fire('Error','Select a file','error');
    const fd = new FormData(); fd.append('file', file);
    setLoading(true);
    try {
      const { data } = await api.post('/upload-pdf', fd, { headers: { 'Content-Type': 'multipart/form-data' }});
      Swal.fire('OK','Uploaded','success');
      onUploaded && onUploaded(data);
    } catch (err) {
      Swal.fire('Error', err?.response?.data?.message || 'Upload failed','error');
    } finally { setLoading(false); }
  };
  return (
    <div className="p-3 border rounded">
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={upload} className="ml-2 bg-blue-600 text-white px-3 py-1 rounded">
        {loading ? <Loader /> : 'Upload'}
      </button>
    </div>
  );
}
