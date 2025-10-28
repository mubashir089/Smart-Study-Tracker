import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import API from '../api';

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = async (formData) => {
    try {
      await API.post('/auth/register', formData);
      alert('Registration successful!');
      navigate('/login');
    } catch (error) {
      alert('Something went wrong');
    }
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-bold mb-6">Register</h2>
      <AuthForm onSubmit={handleRegister} showName submitLabel="Register" />
    </div>
  );
}
