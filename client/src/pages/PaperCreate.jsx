import React, { useEffect, useState } from 'react';
import { listMCQ } from '../services/mcqService';
import { createPaper } from '../services/paperService';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';

export default function PaperCreate() {
  const [mcqs, setMcqs] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    try {
      const { mcqs } = await listMCQ();
      setMcqs(mcqs);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(()=>{ fetch(); }, []);

  const toggle = (id) => {
    const s = new Set(selected);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelected(s);
  };

  const submit = async () => {
    if (!title) return Swal.fire('Error','Title required','error');
    if (selected.size === 0) return Swal.fire('Error','Select MCQs','error');
    setLoading(true);
    try {
      const payload = {
        title,
        mcqIds: Array.from(selected)
      };
      const { paper } = await createPaper(payload);
      Swal.fire('OK','Paper created','success');
      // optionally redirect to paper detail or download
      setTitle(''); setSelected(new Set());
    } catch (err) {
      Swal.fire('Error', err?.response?.data?.message || 'Create failed','error');
    } finally { setLoading(false); }
  };

  const totalSelectedMarks = () => {
    return mcqs.filter(m => selected.has(m._id)).reduce((s,m)=>s+(Number(m.marks||0)),0);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Create Paper (Snapshot)</h2>
      <div className="mb-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Paper Title" className="p-2 border w-full max-w-md" />
      </div>

      <div className="mb-4">
        <div className="mb-2 font-medium">Selected total marks: {totalSelectedMarks()}</div>
        <button onClick={submit} className="bg-green-600 text-white px-4 py-2 rounded">
          {loading ? <Loader /> : 'Create Paper'}
        </button>
      </div>

      <div className="space-y-3">
        {mcqs.map(m => (
          <div key={m._id} className="p-3 border rounded flex items-start gap-3">
            <input type="checkbox" checked={selected.has(m._id)} onChange={()=>toggle(m._id)} />
            <div>
              <div className="font-semibold">{m.questionText}</div>
              <div className="text-sm text-gray-600">Marks: {m.marks}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
