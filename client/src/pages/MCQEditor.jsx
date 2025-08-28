import React, { useState } from 'react';
import api from '../api/api';
import { message } from 'antd';

export default function MCQEditor() {
  const [questionHtml, setQuestionHtml] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const payload = { standard: '10', questionHtml, options: options.map(o => ({ text: o })) };
      await api.post('/api/mcqs', payload);
      message.success('MCQ saved');
      setQuestionHtml('');
      setOptions(['','','','']);
    } catch (err) {
      message.error('Save failed');
    } finally { setSaving(false); }
  };

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-xl mb-4">Create MCQ</h2>
      <textarea value={questionHtml} onChange={e=>setQuestionHtml(e.target.value)} rows={6} className="w-full p-2 border rounded" placeholder="Question (HTML allowed)"></textarea>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
        {options.map((o, i) => (
          <input key={i} value={o} onChange={e=>{ const copy = [...options]; copy[i] = e.target.value; setOptions(copy); }} className="p-2 border rounded" placeholder={`Option ${i+1}`} />
        ))}
      </div>
      <button onClick={save} disabled={saving} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">{saving ? 'Saving...' : 'Save MCQ'}</button>
    </div>
  );
}
