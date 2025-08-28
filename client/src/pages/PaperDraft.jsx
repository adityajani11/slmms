import React, { useState } from 'react';
import api from '../api/api';
import { message } from 'antd';

export default function PaperDraft() {
  const [title, setTitle] = useState('');
  const [standard, setStandard] = useState('');
  const [mcqIds, setMcqIds] = useState('');
  const [loading, setLoading] = useState(false);

  const createPaper = async () => {
    setLoading(true);
    try {
      const ids = mcqIds.split(',').map(s => s.trim()).filter(Boolean);
      const res = await api.post('/api/papers', { title, standard, mcqIds: ids });
      message.success('Paper created');
      // optionally call generate pdf:
      await api.post(`/api/papers/${res.data._id}/generate-pdf`);
      message.success('PDF generated');
    } catch (err) {
      message.error('Failed to create paper');
    } finally { setLoading(false); }
  };

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-xl mb-4">Draft Paper</h2>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Paper title" className="w-full p-2 border rounded mb-2"/>
      <input value={standard} onChange={e=>setStandard(e.target.value)} placeholder="Standard (e.g. 10)" className="w-full p-2 border rounded mb-2"/>
      <textarea value={mcqIds} onChange={e=>setMcqIds(e.target.value)} rows={3} placeholder="Comma separated MCQ IDs" className="w-full p-2 border rounded mb-2"/>
      <button onClick={createPaper} disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded">{loading ? 'Processing...' : 'Create & Generate PDF'}</button>
    </div>
  );
}
