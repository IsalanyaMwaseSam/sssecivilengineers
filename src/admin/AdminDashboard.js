import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../config';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [message] = useState('Welcome to the Admin Dashboard!');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('token');
          navigate('/admin/login');
        }
      } catch (err) {
        console.error('Could not verify session with backend:', err);
      }
    };

    verifyToken();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-uppercase section-title">Admin Dashboard</h2>
        <button className="btn btn-danger py-2 px-4 rounded-pill" onClick={handleLogout}>Logout</button>
      </div>
      <p className="mb-4">{message}</p>

      <div className="mt-4">
        <button className="btn btn-primary py-2 px-4 rounded-pill me-2" onClick={() => navigate('/admin/gallery')}>Manage Gallery</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
