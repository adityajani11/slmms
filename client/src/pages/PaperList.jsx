import React, { useEffect, useState } from 'react';
import { listPapers, getPaper } from '../services/paperService';
import Loader from '../components/Loader';
import api from '../services/api';

export default function PaperList(){
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const { papers } = await listPapers();
      setPapers(papers);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(()=>{ fetch(); }, []);

  const downloadPDF = async (id) => {
    // If server had a /paper-download/:id that returns a PDF file,
    // implement it. For now, get paper detail and generate client-side or call server endpoint that produces PDF.
    // Placeholder: open paper detail endpoint
    window.open(`/api/v1/paper-detail/${id}`, '_blank');
  };

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Papers</h2>
      <div className="space-y-3">
        {papers.map(p => (
          <div key={p._id} className="p-3 border rounded flex justify-between items-center">
            <div>
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-600">Total Marks: {p.totalMarks}</div>
            </div>
            <div>
              <button onClick={()=>downloadPDF(p._id)} className="text-blue-600">Open</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
