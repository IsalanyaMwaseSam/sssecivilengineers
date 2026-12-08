import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE, parseJsonSafe } from '../config';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [galleryCount, setGalleryCount] = useState(0);
  const [inquiries, setInquiries] = useState([]);
  const [storageInfo, setStorageInfo] = useState({ storage: 'checking...', db: 'sqlite' });
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const handleAuthFailure = useCallback(() => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  }, [navigate]);

  const loadDashboard = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    try {
      const verifyRes = await fetch(`${API_BASE}/api/verify`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (verifyRes.status === 401 || verifyRes.status === 403) {
        handleAuthFailure();
        return;
      }

      const [galleryRes, inquiriesRes, healthRes] = await Promise.all([
        fetch(`${API_BASE}/api/gallery`),
        fetch(`${API_BASE}/api/inquiries`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_BASE}/api/health`),
      ]);

      if (galleryRes.ok) {
        const gData = await parseJsonSafe(galleryRes);
        setGalleryCount(Array.isArray(gData) ? gData.length : 0);
      }

      if (inquiriesRes.status === 401 || inquiriesRes.status === 403) {
        handleAuthFailure();
        return;
      }
      if (inquiriesRes.ok) {
        const iData = await parseJsonSafe(inquiriesRes);
        setInquiries(Array.isArray(iData) ? iData : []);
      }

      if (healthRes.ok) {
        const hData = await parseJsonSafe(healthRes);
        setStorageInfo({
          storage: hData.storage || 'local',
          db: hData.db || 'sqlite',
        });
      }
    } catch (err) {
      console.error('Dashboard load error:', err);
      setNotice('Could not refresh some dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [navigate, handleAuthFailure]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const updateInquiryStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_BASE}/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401 || res.status === 403) return handleAuthFailure();
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
        );
      }
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_BASE}/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) return handleAuthFailure();
      if (res.ok) {
        setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      }
    } catch (err) {
      console.error('Delete inquiry failed:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <section className="ts-admin-shell">
      <div className="container">
        {/* Top bar */}
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <span className="ts-eyebrow mb-2">Triple S Control Panel</span>
            <h2 className="mb-0">Admin Dashboard</h2>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-ts-primary py-2 px-3"
              onClick={() => navigate('/admin/gallery')}
            >
              <i className="bi bi-images"></i>
              <span>Manage Gallery</span>
            </button>
            <button
              type="button"
              className="btn btn-outline-danger fw-semibold px-3"
              style={{ borderRadius: '10px' }}
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right me-1"></i>
              Logout
            </button>
          </div>
        </div>

        {notice && <div className="alert alert-warning small py-2">{notice}</div>}

        {/* KPI Tiles */}
        <div className="row g-3 mb-4">
          <div className="col-6 col-lg-3">
            <div className="ts-stat-tile">
              <div className="small text-muted mb-1">Gallery Photos</div>
              <div className="ts-stat-num">{galleryCount}</div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="ts-stat-tile">
              <div className="small text-muted mb-1">Total Inquiries</div>
              <div className="ts-stat-num">{inquiries.length}</div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="ts-stat-tile">
              <div className="small text-muted mb-1">New Inquiries</div>
              <div className="ts-stat-num text-primary">{newInquiriesCount}</div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="ts-stat-tile">
              <div className="small text-muted mb-1">Database Storage</div>
              <div className="fw-bold text-uppercase small mt-2">
                <i
                  className={`bi ${
                    storageInfo.storage === 'cloudflare-r2'
                      ? 'bi-cloud-check-fill text-success'
                      : 'bi-hdd-fill text-warning'
                  } me-1`}
                ></i>
                {storageInfo.storage === 'cloudflare-r2' ? 'Cloudflare R2 + SQLite' : 'Local SQLite'}
              </div>
            </div>
          </div>
        </div>

        {/* Client Inquiries Inbox */}
        <div className="bg-white rounded-3 border p-4" style={{ boxShadow: 'var(--ts-shadow-sm)' }}>
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h5 className="mb-0">Client Inquiries & Quote Requests</h5>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={loadDashboard}
            >
              <i className="bi bi-arrow-clockwise me-1"></i>Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-muted small mb-0">Loading inquiries...</p>
          ) : inquiries.length === 0 ? (
            <p className="text-muted small mb-0">
              No client inquiries yet. Messages submitted from the Contact & Quote forms will appear
              here.
            </p>
          ) : (
            <div className="d-flex flex-column gap-3">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-3 rounded-3 border"
                  style={{ borderColor: 'var(--ts-border)', background: '#fafcff' }}
                >
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                    <div>
                      <strong className="me-2">{inq.name}</strong>
                      <span className="small text-muted">{inq.email}</span>
                      {inq.phone && <span className="small text-muted ms-2">• {inq.phone}</span>}
                    </div>
                    <span className={`ts-badge-status ts-badge-${inq.status || 'new'}`}>
                      {inq.status || 'new'}
                    </span>
                  </div>
                  {inq.subject && (
                    <div className="small fw-semibold text-primary mb-1">{inq.subject}</div>
                  )}
                  <p className="small mb-3">{inq.message}</p>
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <span className="small text-muted">
                      {inq.created_at ? new Date(inq.created_at).toLocaleString() : ''}
                    </span>
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => updateInquiryStatus(inq.id, 'reviewed')}
                      >
                        Mark Reviewed
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-success"
                        onClick={() => updateInquiryStatus(inq.id, 'replied')}
                      >
                        Mark Replied
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteInquiry(inq.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
