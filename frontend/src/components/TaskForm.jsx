import React, { useState, useEffect } from 'react';

export default function TaskForm({ onSubmit, initial = null, onCancel }) {
  const [form, setForm] = useState({
    taskName: '',
    subject: '',
    estimatedTime: '',
    priority: 'Medium',
  });

  useEffect(() => {
    if (initial) setForm(initial);
  }, [initial]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input name="taskName" value={form.taskName} onChange={change} placeholder="Task name" className="p-2 border rounded" required />
        <input name="subject" value={form.subject} onChange={change} placeholder="Subject" className="p-2 border rounded" />
        <input name="estimatedTime" value={form.estimatedTime} onChange={change} placeholder="Estimated time (min)" className="p-2 border rounded" />
        <select name="priority" value={form.priority} onChange={change} className="p-2 border rounded">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>
      <div className="mt-3 flex space-x-2">
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
        {onCancel && <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>}
      </div>
    </form>
  );
}
