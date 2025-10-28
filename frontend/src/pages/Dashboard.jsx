import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { getToken, clearToken } from '../utils/token';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = getToken();
    if (!token) navigate('/login');
    else fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setTasks(res.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleAdd = async (form) => {
    try {
      await API.post('/tasks', form, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      fetchTasks();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      await API.put(`/tasks/${task._id}`, { ...task, status: newStatus }, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleEdit = async (form) => {
    try {
      await API.put(`/tasks/${editing._id}`, form, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setEditing(null);
      fetchTasks();
    } catch (error) {
      console.error('Error editing task:', error);
    }
  };

  const handleLogout = () => {
    clearToken();
    navigate('/login');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Study Tasks</h2>
        <button onClick={handleLogout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
      </div>

      <TaskForm
        onSubmit={editing ? handleEdit : handleAdd}
        initial={editing}
        onCancel={() => setEditing(null)}
      />

      <div className="mt-6">
        <TaskList
          tasks={tasks}
          onDelete={handleDelete}
          onToggleComplete={handleToggleComplete}
          onEdit={(task) => setEditing(task)}
        />
      </div>
    </div>
  );
}
