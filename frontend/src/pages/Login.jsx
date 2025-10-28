import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import API from '../api';
import { setToken } from '../utils/token';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = async (formData) => {
    try {
      const res = await API.post('/auth/login', formData);
      setToken(res.data.token);
      navigate('/dashboard');
    } catch (error) {
      alert('Invalid credentials');
    }
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-bold mb-6">Login</h2>
      <AuthForm onSubmit={handleLogin} submitLabel="Login" />
    </div>
  );
}

