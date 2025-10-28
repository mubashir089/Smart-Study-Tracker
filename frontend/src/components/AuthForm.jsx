import React, { useState } from 'react';

export default function AuthForm({ onSubmit, initial = { name: '', email: '', password: '' }, showName = false, submitLabel }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onSubmit(form);
    } catch (err) {
      setError('Something went wrong');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      {showName && (
        <div className="mb-4">
          <label className="block mb-1 font-medium">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>
      )}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full p-2 border rounded" required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-medium">Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full p-2 border rounded" required />
      </div>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
        {submitLabel}
      </button>
    </form>
  );
}
