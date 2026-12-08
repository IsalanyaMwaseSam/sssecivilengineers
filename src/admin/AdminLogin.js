import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE, parseJsonSafe } from '../config';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await parseJsonSafe(response);

      if (response.ok && data.token) {
        localStorage.setItem('token', data.token);
        navigate('/admin/dashboard');
      } else {
        setError(data.message || 'Invalid username or password.');
      }
    } catch (err) {
      setError('Could not connect to the backend server. Please try again.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="ts-admin-shell d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5">
            <div className="bg-white rounded-3 border p-4 p-md-5" style={{ boxShadow: 'var(--ts-shadow-md)' }}>
              <div className="text-center mb-4">
                <div
                  className="ts-brand-mark mx-auto mb-3"
                  style={{ width: '52px', height: '52px', fontSize: '1.4rem' }}
                >
                  <i className="bi bi-shield-lock-fill"></i>
                </div>
                <h3 className="mb-1">Admin Portal</h3>
                <p className="small text-muted mb-0">
                  Sign in to manage gallery photos and client inquiries.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="alert alert-danger py-2 px-3 small mb-3" role="alert">
                    {error}
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="usernameInput" className="form-label small fw-semibold mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    className="ts-input"
                    id="usernameInput"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="passwordInput" className="form-label small fw-semibold mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    className="ts-input"
                    id="passwordInput"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-ts-primary w-100" disabled={submitting}>
                  <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
                  <i className="bi bi-box-arrow-in-right"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;
