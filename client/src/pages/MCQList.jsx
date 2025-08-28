import React, { useEffect, useState } from 'react';
import { listMCQ, deleteMCQ } from '../services/mcqService';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';

export default function MCQList() {
  const [mcqs, setMcqs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const { mcqs } = await listMCQ();
      setMcqs(mcqs);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(()=>{ fetch(); }, []);

  const handleDelete = async (id) => {
    const res = await Swal.fire({ title:'Confirm', text:'Delete MCQ?', icon:'warning', showCancelButton:true });
    if (res.isConfirmed) {
      await deleteMCQ(id);
      Swal.fire('Deleted','','success');
      fetch();
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">MCQs</h2>
      <div className="space-y-3">
        {mcqs.map(m => (
          <div key={m._id} className="p-3 border rounded">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{m.questionText}</div>
                <div className="text-sm text-gray-600">Marks: {m.marks}</div>
              </div>
              <div>
                <button onClick={()=>handleDelete(m._id)} className="text-red-600 mr-2">Delete</button>
                {/* edit link could be added */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
