import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="font-bold text-lg text-indigo-600">Smart Study Tracker</Link>
            <div className="space-x-3">
              <Link to="/login" className="text-sm text-gray-600 hover:text-indigo-600">Login</Link>
              <Link to="/register" className="text-sm text-gray-600 hover:text-indigo-600">Register</Link>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={
              <div className="text-center py-20">
                <h1 className="text-3xl font-bold">Welcome to Smart Study Tracker</h1>
                <p className="mt-4 text-gray-600">Login or register to manage your study tasks.</p>
              </div>
            } />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
