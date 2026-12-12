import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE, parseJsonSafe } from '../config';
import { useSite, THEME_PRESETS, resolveImageUrl, applyThemeColors } from '../context/SiteContext';
import AdminClientsCrm from './AdminClientsCrm';
import AdminContentManager from './AdminContentManager';

const PROJECT_CATEGORIES = ['Construction', 'Renovation', 'Design & Finishing', 'Civil Works'];

const TABS = [
  { id: 'overview', label: 'Overview & Visits', icon: 'bi-graph-up-arrow' },
  { id: 'clients', label: 'Clients & Progress', icon: 'bi-people' },
  { id: 'inquiries', label: 'Consultations', icon: 'bi-chat-left-text' },
  { id: 'projects', label: 'Projects CMS', icon: 'bi-building' },
  { id: 'content', label: 'Plans, Reviews & Team', icon: 'bi-collection' },
  { id: 'settings', label: 'Site & Theme', icon: 'bi-palette' },
  { id: 'security', label: 'Security', icon: 'bi-shield-lock' },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { settings, projects, refreshSiteData } = useSite();

  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ type: '', text: '' });

  // Dashboard data
  const [adminUser, setAdminUser] = useState('admin');
  const [galleryCount, setGalleryCount] = useState(0);
  const [inquiries, setInquiries] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalVisits: 0,
    todayVisits: 0,
    last7DaysVisits: 0,
    mobileCount: 0,
    desktopCount: 0,
    topPages: [],
    dailySeries: [],
  });
  const [storageInfo, setStorageInfo] = useState({ storage: 'local', bucket: '' });
  const [auditLogs, setAuditLogs] = useState([]);

  // Projects CMS form state (supports multiple photos per project)
  const [projectList, setProjectList] = useState([]);
  const [projEditId, setProjEditId] = useState(null);
  const [projTitle, setProjTitle] = useState('');
  const [projLocation, setProjLocation] = useState('');
  const [projCategory, setProjCategory] = useState('Construction');
  const [projDesc, setProjDesc] = useState('');
  const [projFiles, setProjFiles] = useState([]);
  const [projPreviews, setProjPreviews] = useState([]);
  const [projExistingImages, setProjExistingImages] = useState([]);
  const [projSaving, setProjSaving] = useState(false);
  const projFileRef = useRef(null);

  // Settings & Theme form state
  const [settingsForm, setSettingsForm] = useState(settings);
  const [settingsSaving, setSettingsSaving] = useState(false);

  // Security password change state
  const [pwForm, setPwForm] = useState({
    newUsername: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [pwSaving, setPwSaving] = useState(false);

  const showToast = (type, text) => {
    setToast({ type, text });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthFailure = useCallback(() => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  }, [navigate]);

  const loadAllData = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const authHeaders = { Authorization: `Bearer ${token}` };

    try {
      const verifyRes = await fetch(`${API_BASE}/api/verify`, { headers: authHeaders });
      if (verifyRes.status === 401 || verifyRes.status === 403) {
        handleAuthFailure();
        return;
      }
      const vData = await parseJsonSafe(verifyRes);
      if (vData?.user?.username) {
        setAdminUser(vData.user.username);
        setPwForm((prev) => ({ ...prev, newUsername: prev.newUsername || vData.user.username }));
      }

      const [gRes, iRes, aRes, pRes, sRes, hRes, lRes] = await Promise.all([
        fetch(`${API_BASE}/api/gallery`),
        fetch(`${API_BASE}/api/inquiries`, { headers: authHeaders }),
        fetch(`${API_BASE}/api/analytics/summary`, { headers: authHeaders }),
        fetch(`${API_BASE}/api/projects`),
        fetch(`${API_BASE}/api/settings`),
        fetch(`${API_BASE}/api/health`),
        fetch(`${API_BASE}/api/admin/audit-logs`, { headers: authHeaders }),
      ]);

      if (gRes.ok) {
        const gData = await parseJsonSafe(gRes);
        setGalleryCount(Array.isArray(gData) ? gData.length : 0);
      }
      if (iRes.ok) {
        const iData = await parseJsonSafe(iRes);
        setInquiries(Array.isArray(iData) ? iData : []);
      }
      if (aRes.ok) {
        const aData = await parseJsonSafe(aRes);
        if (aData && typeof aData === 'object') setAnalytics(aData);
      }
      if (pRes.ok) {
        const pData = await parseJsonSafe(pRes);
        setProjectList(Array.isArray(pData) ? pData : []);
      } else {
        setProjectList(projects);
      }
      if (sRes.ok) {
        const sData = await parseJsonSafe(sRes);
        if (sData && typeof sData === 'object') setSettingsForm(sData);
      }
      if (hRes.ok) {
        const hData = await parseJsonSafe(hRes);
        setStorageInfo({ storage: hData.storage || 'local', bucket: hData.bucket || '' });
      }
      if (lRes.ok) {
        const lData = await parseJsonSafe(lRes);
        setAuditLogs(Array.isArray(lData) ? lData : []);
      }
    } catch (err) {
      console.error('Admin load error:', err);
      showToast('error', 'Could not load some dashboard data. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  }, [navigate, handleAuthFailure, projects]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Inquiry actions
  const updateInquiryStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_BASE}/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401 || res.status === 403) return handleAuthFailure();
      if (res.ok) {
        setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm('Delete this consultation request?')) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_BASE}/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) return handleAuthFailure();
      if (res.ok) {
        setInquiries((prev) => prev.filter((inq) => inq.id !== id));
        showToast('success', 'Inquiry deleted.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Project CMS actions
  const clearNewProjectFiles = () => {
    projPreviews.forEach((url) => URL.revokeObjectURL(url));
    setProjFiles([]);
    setProjPreviews([]);
    if (projFileRef.current) projFileRef.current.value = '';
  };

  const resetProjectForm = () => {
    setProjEditId(null);
    setProjTitle('');
    setProjLocation('');
    setProjCategory('Construction');
    setProjDesc('');
    setProjExistingImages([]);
    clearNewProjectFiles();
  };

  const handleProjectFilesSelected = (e) => {
    const picked = Array.from(e.target.files || []);
    if (picked.length === 0) return;

    const maxNew = Math.max(0, 15 - projFiles.length);
    const toAdd = picked.slice(0, maxNew);
    const newUrls = toAdd.map((file) => URL.createObjectURL(file));
    setProjFiles((prev) => [...prev, ...toAdd]);
    setProjPreviews((prev) => [...prev, ...newUrls]);
    if (projFileRef.current) projFileRef.current.value = '';
  };

  const handleRemoveNewProjectFile = (idx) => {
    URL.revokeObjectURL(projPreviews[idx]);
    setProjFiles((prev) => prev.filter((_, i) => i !== idx));
    setProjPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveExistingProjectImage = (url) => {
    setProjExistingImages((prev) => prev.filter((u) => u !== url));
  };

  const handleMakeCoverExistingImage = (url) => {
    setProjExistingImages((prev) => [url, ...prev.filter((u) => u !== url)]);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return handleAuthFailure();

    const fd = new FormData();
    fd.append('title', projTitle);
    fd.append('location', projLocation);
    fd.append('category', projCategory);
    fd.append('description', projDesc);
    if (projEditId) {
      fd.append('keepImages', JSON.stringify(projExistingImages));
    }
    projFiles.forEach((file) => fd.append('images', file));

    setProjSaving(true);
    try {
      const url = projEditId
        ? `${API_BASE}/api/projects/${projEditId}`
        : `${API_BASE}/api/projects`;
      const res = await fetch(url, {
        method: projEditId ? 'PUT' : 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (res.status === 401 || res.status === 403) return handleAuthFailure();
      const data = await parseJsonSafe(res);
      if (res.ok) {
        showToast('success', data.message || 'Project saved!');
        resetProjectForm();
        await loadAllData();
        refreshSiteData();
      } else {
        showToast('error', data.message || 'Could not save project.');
      }
    } catch (err) {
      showToast('error', 'Network error while saving project.');
    } finally {
      setProjSaving(false);
    }
  };

  const handleEditProject = (p) => {
    setProjEditId(p.id);
    setProjTitle(p.title);
    setProjLocation(p.location || '');
    setProjCategory(p.category || 'Construction');
    setProjDesc(p.description || '');
    const existingList =
      Array.isArray(p.images) && p.images.length > 0 ? p.images : p.image ? [p.image] : [];
    setProjExistingImages(existingList);
    clearNewProjectFiles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Remove this project from the website?')) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API_BASE}/api/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) return handleAuthFailure();
      if (res.ok) {
        showToast('success', 'Project removed.');
        await loadAllData();
        refreshSiteData();
      }
    } catch (err) {
      showToast('error', 'Failed to delete project.');
    }
  };

  // Site Settings & Theme actions
  const handleSettingsChange = (key, value) => {
    setSettingsForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'primaryColor' || key === 'darkColor') {
        applyThemeColors(next.primaryColor, next.darkColor);
      }
      return next;
    });
  };

  const applyPreset = (preset) => {
    setSettingsForm((prev) => ({
      ...prev,
      themePreset: preset.id,
      primaryColor: preset.primaryColor,
      darkColor: preset.darkColor,
    }));
    applyThemeColors(preset.primaryColor, preset.darkColor);
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return handleAuthFailure();

    setSettingsSaving(true);
    try {
      const res = await fetch(`${API_BASE}/api/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(settingsForm),
      });
      if (res.status === 401 || res.status === 403) return handleAuthFailure();
      const data = await parseJsonSafe(res);
      if (res.ok) {
        showToast('success', data.message || 'Website settings & theme updated live!');
        refreshSiteData();
      } else {
        showToast('error', data.message || 'Could not save settings.');
      }
    } catch (err) {
      showToast('error', 'Network error while saving settings.');
    } finally {
      setSettingsSaving(false);
    }
  };

  // Security password change
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      showToast('error', 'New password and confirmation do not match.');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) return handleAuthFailure();

    setPwSaving(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          newUsername: pwForm.newUsername,
          currentPassword: pwForm.currentPassword,
          newPassword: pwForm.newPassword,
        }),
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setAdminUser(data.username || adminUser);
        setPwForm((prev) => ({
          ...prev,
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        }));
        showToast('success', data.message || 'Password updated safely!');
        loadAllData();
      } else {
        showToast('error', data.message || 'Could not change password.');
      }
    } catch (err) {
      showToast('error', 'Network error while updating password.');
    } finally {
      setPwSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;
  const maxDaily = Math.max(1, ...analytics.dailySeries.map((d) => d.views));
  const totalDevices = Math.max(1, analytics.mobileCount + analytics.desktopCount);
  const mobilePct = Math.round((analytics.mobileCount / totalDevices) * 100);

  return (
    <section className="ts-admin-shell">
      <div className="container">
        {/* Top Bar */}
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <span className="ts-eyebrow mb-1">Signed in as {adminUser}</span>
            <h2 className="mb-0">Triple S Admin Center</h2>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-ts-primary py-2 px-3"
              onClick={() => navigate('/letterhead')}
            >
              <i className="bi bi-file-earmark-text"></i>
              <span>Official Letterhead</span>
            </button>
            <button
              type="button"
              className="btn-ts-dark py-2 px-3"
              onClick={() => navigate('/admin/gallery')}
            >
              <i className="bi bi-images"></i>
              <span>Photo Gallery ({galleryCount})</span>
            </button>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm fw-semibold px-3"
              style={{ borderRadius: '9px' }}
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right me-1"></i>
              Logout
            </button>
          </div>
        </div>

        {/* Toast Alert */}
        {toast.text && (
          <div
            className={`alert ${
              toast.type === 'success' ? 'alert-success' : 'alert-danger'
            } d-flex align-items-center justify-content-between py-2 px-3 small mb-3`}
          >
            <span>{toast.text}</span>
            <button
              type="button"
              className="btn-close btn-sm"
              aria-label="Close"
              onClick={() => setToast({ type: '', text: '' })}
            ></button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`ts-filter-pill d-inline-flex align-items-center gap-2${
                activeTab === tab.id ? ' active' : ''
              }`}
            >
              <i className={`bi ${tab.icon}`}></i>
              <span>{tab.label}</span>
              {tab.id === 'inquiries' && newInquiriesCount > 0 && (
                <span className="badge rounded-pill bg-danger">{newInquiriesCount}</span>
              )}
            </button>
          ))}
        </div>

        {loading && (
          <div className="bg-white rounded-3 border p-4 text-center small text-muted mb-4">
            Loading dashboard data...
          </div>
        )}

        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'overview' && (
          <>
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg-3">
                <div className="ts-stat-tile">
                  <div className="ts-stat-label">Total Website Visits</div>
                  <div className="ts-stat-num">{analytics.totalVisits}</div>
                  <div className="small text-success mt-1" style={{ fontSize: '0.74rem' }}>
                    {analytics.todayVisits} today • {analytics.last7DaysVisits} this week
                  </div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="ts-stat-tile">
                  <div className="ts-stat-label">Client Consultations</div>
                  <div className="ts-stat-num">{inquiries.length}</div>
                  <div className="small text-primary mt-1" style={{ fontSize: '0.74rem' }}>
                    {newInquiriesCount} waiting for reply
                  </div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="ts-stat-tile">
                  <div className="ts-stat-label">Projects & Photos</div>
                  <div className="ts-stat-num">
                    {projectList.length} / {galleryCount}
                  </div>
                  <div className="small text-muted mt-1" style={{ fontSize: '0.74rem' }}>
                    Projects / Gallery photos
                  </div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="ts-stat-tile">
                  <div className="ts-stat-label">Database Backup</div>
                  <div className="fw-bold small mt-2">
                    <i
                      className={`bi ${
                        storageInfo.storage === 'cloudflare-r2'
                          ? 'bi-cloud-check-fill text-success'
                          : 'bi-hdd-fill text-warning'
                      } me-1`}
                    ></i>
                    {storageInfo.storage === 'cloudflare-r2'
                      ? `Cloudflare R2 (${storageInfo.bucket})`
                      : 'Local SQLite'}
                  </div>
                  <div className="small text-muted mt-1" style={{ fontSize: '0.74rem' }}>
                    SQLite auto-synced
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4">
              {/* 7-Day Visits Chart */}
              <div className="col-lg-7">
                <div className="bg-white rounded-3 border p-4 h-100">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h6 className="mb-0">Website Visits (Last 7 Days)</h6>
                    <span className="small text-muted">
                      Mobile: {mobilePct}% • Desktop: {100 - mobilePct}%
                    </span>
                  </div>
                  <div className="d-flex align-items-end justify-content-between gap-2" style={{ height: '165px' }}>
                    {analytics.dailySeries.map((day) => {
                      const heightPct = Math.max(8, Math.round((day.views / maxDaily) * 100));
                      return (
                        <div
                          key={day.date}
                          className="d-flex flex-column align-items-center flex-grow-1 h-100 justify-content-end"
                        >
                          <span className="small fw-semibold mb-1" style={{ fontSize: '0.74rem' }}>
                            {day.views}
                          </span>
                          <div
                            className="w-100 rounded-top"
                            style={{
                              height: `${heightPct}%`,
                              maxWidth: '42px',
                              background: 'var(--ts-amber)',
                              opacity: day.views > 0 ? 1 : 0.25,
                            }}
                          />
                          <span className="text-muted mt-1" style={{ fontSize: '0.68rem' }}>
                            {day.date.slice(5)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Top Pages */}
              <div className="col-lg-5">
                <div className="bg-white rounded-3 border p-4 h-100">
                  <h6 className="mb-3">Most Visited Pages</h6>
                  {analytics.topPages.length === 0 ? (
                    <p className="small text-muted mb-0">
                      Visit counts will appear here as visitors browse your website.
                    </p>
                  ) : (
                    <div className="d-flex flex-column gap-2">
                      {analytics.topPages.map((pg) => (
                        <div
                          key={pg.path}
                          className="d-flex align-items-center justify-content-between small p-2 rounded bg-light"
                        >
                          <span className="fw-semibold">{pg.path}</span>
                          <span className="badge bg-dark">{pg.views}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* TAB: CLIENTS & PROGRESS CRM */}
        {activeTab === 'clients' && (
          <AdminClientsCrm onAuthError={handleAuthFailure} onNotify={showToast} />
        )}

        {/* TAB: PLANS, REVIEWS & TEAM CMS */}
        {activeTab === 'content' && (
          <AdminContentManager onAuthError={handleAuthFailure} onNotify={showToast} />
        )}

        {/* TAB 2: CONSULTATIONS & INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3 border p-3 p-md-4">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <h5 className="mb-0">Client Consultation Requests ({inquiries.length})</h5>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={loadAllData}
              >
                <i className="bi bi-arrow-clockwise me-1"></i>Refresh
              </button>
            </div>

            {inquiries.length === 0 ? (
              <p className="text-muted small mb-0">
                No consultation requests yet. Requests sent from your website forms will show up
                here immediately.
              </p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {inquiries.map((inq) => {
                  const cleanPhone = (inq.phone || '').replace(/[^\d+]/g, '');
                  const waDigits = cleanPhone.replace(/^\+/, '').replace(/^0/, '256');
                  return (
                    <div key={inq.id} className="ts-inquiry-card">
                      {/* Header: Client Name + Status */}
                      <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                        <div className="flex-grow-1" style={{ minWidth: 0 }}>
                          <div className="fw-bold ts-inquiry-text">{inq.name}</div>
                          <div className="d-flex flex-column flex-sm-row flex-wrap gap-1 gap-sm-3 mt-1 small">
                            {inq.phone && (
                              <a
                                href={`tel:${cleanPhone}`}
                                className="text-dark fw-semibold ts-inquiry-text"
                              >
                                <i className="bi bi-telephone text-primary me-1"></i>
                                {inq.phone}
                              </a>
                            )}
                            {inq.email && (
                              <a
                                href={`mailto:${inq.email}`}
                                className="text-muted ts-inquiry-text"
                              >
                                <i className="bi bi-envelope me-1"></i>
                                {inq.email}
                              </a>
                            )}
                          </div>
                        </div>
                        <span
                          className={`ts-badge-status ts-badge-${inq.status || 'new'} flex-shrink-0`}
                        >
                          {inq.status || 'new'}
                        </span>
                      </div>

                      {/* Wrapping Consultation Chips (never overflow screen) */}
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {inq.service_type && (
                          <span className="ts-meta-chip">
                            <i className="bi bi-hammer text-primary me-1 flex-shrink-0"></i>
                            <span>{inq.service_type}</span>
                          </span>
                        )}
                        {inq.location && (
                          <span className="ts-meta-chip">
                            <i className="bi bi-geo-alt text-primary me-1 flex-shrink-0"></i>
                            <span>Site: {inq.location}</span>
                          </span>
                        )}
                        {inq.budget_range && (
                          <span className="ts-meta-chip">
                            <i className="bi bi-cash-coin text-primary me-1 flex-shrink-0"></i>
                            <span>Budget: {inq.budget_range}</span>
                          </span>
                        )}
                        {inq.preferred_date && (
                          <span className="ts-meta-chip">
                            <i className="bi bi-calendar-event text-primary me-1 flex-shrink-0"></i>
                            <span>Date: {inq.preferred_date}</span>
                          </span>
                        )}
                        {inq.contact_method && (
                          <span className="ts-meta-chip ts-meta-chip-accent">
                            <i className="bi bi-chat-dots me-1 flex-shrink-0"></i>
                            <span>Prefers: {inq.contact_method}</span>
                          </span>
                        )}
                      </div>

                      {/* Message Body */}
                      <p className="small mb-3 p-2 p-sm-3 rounded bg-white border ts-inquiry-text">
                        {inq.message}
                      </p>

                      {/* Timestamp + Mobile-Friendly Button Grid */}
                      <div className="d-flex flex-column gap-2">
                        <span className="small text-muted" style={{ fontSize: '0.75rem' }}>
                          <i className="bi bi-clock me-1"></i>
                          {inq.created_at ? new Date(inq.created_at).toLocaleString() : ''}
                        </span>
                        <div className="ts-inquiry-actions">
                          {waDigits && (
                            <a
                              href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                                `Hello ${inq.name}, this is Triple S Expendables Civil Engineers Ltd following up on your consultation request.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-success"
                            >
                              <i className="fab fa-whatsapp"></i>
                              <span>WhatsApp</span>
                            </a>
                          )}
                          {cleanPhone && (
                            <a href={`tel:${cleanPhone}`} className="btn btn-sm btn-outline-dark">
                              <i className="bi bi-telephone"></i>
                              <span>Call</span>
                            </a>
                          )}
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => updateInquiryStatus(inq.id, 'scheduled')}
                          >
                            <i className="bi bi-calendar-check"></i>
                            <span>Scheduled</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-success"
                            onClick={() => updateInquiryStatus(inq.id, 'replied')}
                          >
                            <i className="bi bi-check2-all"></i>
                            <span>Replied</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger ts-action-full-sm"
                            onClick={() => deleteInquiry(inq.id)}
                          >
                            <i className="bi bi-trash"></i>
                            <span>Delete Request</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROJECTS CMS */}
        {activeTab === 'projects' && (
          <>
            <form onSubmit={handleSaveProject} className="bg-white rounded-3 border p-4 mb-4">
              <h5 className="mb-3">
                {projEditId ? 'Edit Website Project' : 'Add a New Project to Website'}
              </h5>
              <div className="row g-3">
                <div className="col-md-5">
                  <label className="form-label small fw-semibold mb-1" htmlFor="p-title">
                    Project Title *
                  </label>
                  <input
                    id="p-title"
                    type="text"
                    className="ts-input"
                    placeholder="e.g. 4-Bedroom House in Kira"
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold mb-1" htmlFor="p-loc">
                    Location
                  </label>
                  <input
                    id="p-loc"
                    type="text"
                    className="ts-input"
                    placeholder="e.g. Kira, Wakiso"
                    value={projLocation}
                    onChange={(e) => setProjLocation(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="p-cat">
                    Category
                  </label>
                  <select
                    id="p-cat"
                    className="ts-input"
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                  >
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold mb-1" htmlFor="p-desc">
                    Short Description
                  </label>
                  <textarea
                    id="p-desc"
                    rows="2"
                    className="ts-input"
                    placeholder="Describe the work done in plain language..."
                    value={projDesc}
                    onChange={(e) => setProjDesc(e.target.value)}
                  ></textarea>
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold mb-1" htmlFor="p-img">
                    Project Photos — Select Multiple at Once (up to 15 photos, 6MB each)
                  </label>
                  <input
                    ref={projFileRef}
                    id="p-img"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="ts-input"
                    onChange={handleProjectFilesSelected}
                  />
                  <div className="small text-muted mt-1">
                    You can select several photos together for this one project (front, interior,
                    roof, compound). First photo is used as the cover.
                  </div>

                  {/* Existing saved photos when editing */}
                  {projEditId && projExistingImages.length > 0 && (
                    <div className="mt-3">
                      <div className="small fw-semibold mb-2">
                        Saved Photos in This Project ({projExistingImages.length})
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {projExistingImages.map((url, idx) => (
                          <div
                            key={`${url}-${idx}`}
                            className="position-relative border rounded-2 overflow-hidden bg-light"
                            style={{ width: '92px' }}
                          >
                            <img
                              src={resolveImageUrl(url)}
                              alt={`Saved ${idx + 1}`}
                              style={{ width: '92px', height: '72px', objectFit: 'cover', display: 'block' }}
                            />
                            <button
                              type="button"
                              className="btn btn-danger btn-sm p-0 position-absolute top-0 end-0"
                              style={{ width: '22px', height: '22px', lineHeight: 1, fontSize: '0.7rem' }}
                              aria-label="Remove saved photo"
                              onClick={() => handleRemoveExistingProjectImage(url)}
                            >
                              ×
                            </button>
                            <div className="p-1 text-center">
                              {idx === 0 ? (
                                <span className="badge bg-primary" style={{ fontSize: '0.62rem' }}>
                                  Cover
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  className="btn btn-link p-0 text-decoration-none"
                                  style={{ fontSize: '0.65rem' }}
                                  onClick={() => handleMakeCoverExistingImage(url)}
                                >
                                  Set Cover
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Newly selected photos queued for upload */}
                  {projPreviews.length > 0 && (
                    <div className="mt-3">
                      <div className="small fw-semibold mb-2 text-primary">
                        New Photos Ready to Upload ({projPreviews.length})
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {projPreviews.map((src, idx) => (
                          <div
                            key={`${src}-${idx}`}
                            className="position-relative border rounded-2 overflow-hidden"
                            style={{ width: '88px', height: '70px' }}
                          >
                            <img
                              src={src}
                              alt={`Upload preview ${idx + 1}`}
                              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                            <button
                              type="button"
                              className="btn btn-danger btn-sm p-0 position-absolute top-0 end-0"
                              style={{ width: '22px', height: '22px', lineHeight: 1, fontSize: '0.7rem' }}
                              aria-label="Remove photo from selection"
                              onClick={() => handleRemoveNewProjectFile(idx)}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="col-12 d-flex flex-wrap gap-2">
                  <button type="submit" className="btn-ts-primary" disabled={projSaving}>
                    {projSaving
                      ? 'Uploading Photos & Saving...'
                      : projEditId
                      ? 'Update Project'
                      : `Add Project${projFiles.length > 0 ? ` (${projFiles.length} photo${projFiles.length === 1 ? '' : 's'})` : ''}`}
                  </button>
                  {projEditId && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={resetProjectForm}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>

            <div className="row g-3">
              {projectList.map((p) => {
                const imgs =
                  Array.isArray(p.images) && p.images.length > 0 ? p.images : [p.image];
                return (
                  <div key={p.id} className="col-sm-6 col-lg-4">
                    <div className="ts-gallery-card">
                      <div className="ts-gallery-thumb" style={{ cursor: 'default', height: '180px' }}>
                        <img src={resolveImageUrl(imgs[0])} alt={p.title} />
                        <span className="ts-cat-tag">{p.category}</span>
                        <span className="ts-photo-count-tag">
                          <i className="bi bi-images"></i>
                          <span>{imgs.length}</span>
                        </span>
                      </div>
                      <div className="p-3 d-flex flex-column flex-grow-1">
                        <h6 className="mb-1 ts-inquiry-text">{p.title}</h6>
                        <div className="small text-primary mb-1 ts-inquiry-text">{p.location}</div>
                        <p className="small text-muted mb-3 flex-grow-1 ts-inquiry-text">{p.description}</p>
                        <div className="ts-inquiry-actions">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEditProject(p)}
                          >
                            Edit / Photos
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDeleteProject(p.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* TAB 4: SITE CONTACTS, TEXT & LIVE THEME */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="bg-white rounded-3 border p-4">
            <h5 className="mb-3">Website Contacts, Content & Theme</h5>

            {/* Theme Presets */}
            <div className="mb-4 p-3 rounded-3 bg-light border">
              <div className="small fw-bold mb-2">Website Color Theme (Live Preview)</div>
              <div className="d-flex flex-wrap gap-2 mb-3">
                {THEME_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`ts-choice-btn d-inline-flex align-items-center gap-2${
                      settingsForm.themePreset === preset.id ? ' active' : ''
                    }`}
                  >
                    <span
                      style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        background: preset.darkColor,
                        display: 'inline-block',
                      }}
                    />
                    <span
                      style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        background: preset.primaryColor,
                        display: 'inline-block',
                      }}
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
              <div className="row g-3">
                <div className="col-6 col-md-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="c-primary">
                    Accent Color
                  </label>
                  <input
                    id="c-primary"
                    type="color"
                    className="form-control form-control-color w-100"
                    value={settingsForm.primaryColor || '#d97706'}
                    onChange={(e) => handleSettingsChange('primaryColor', e.target.value)}
                  />
                </div>
                <div className="col-6 col-md-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="c-dark">
                    Header / Dark Color
                  </label>
                  <input
                    id="c-dark"
                    type="color"
                    className="form-control form-control-color w-100"
                    value={settingsForm.darkColor || '#0b1221'}
                    onChange={(e) => handleSettingsChange('darkColor', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <h6 className="mb-2">Contact Information</h6>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-cname">
                  Company Full Name
                </label>
                <input
                  id="s-cname"
                  type="text"
                  className="ts-input"
                  value={settingsForm.companyName || ''}
                  onChange={(e) => handleSettingsChange('companyName', e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-loc">
                  Office Address
                </label>
                <input
                  id="s-loc"
                  type="text"
                  className="ts-input"
                  value={settingsForm.location || ''}
                  onChange={(e) => handleSettingsChange('location', e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-phone">
                  Phone Number
                </label>
                <input
                  id="s-phone"
                  type="text"
                  className="ts-input"
                  value={settingsForm.phoneDisplay || ''}
                  onChange={(e) => handleSettingsChange('phoneDisplay', e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-wa">
                  WhatsApp Number (digits, e.g. 256787881296)
                </label>
                <input
                  id="s-wa"
                  type="text"
                  className="ts-input"
                  value={settingsForm.whatsappNumber || ''}
                  onChange={(e) => handleSettingsChange('whatsappNumber', e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-email">
                  Email Address
                </label>
                <input
                  id="s-email"
                  type="email"
                  className="ts-input"
                  value={settingsForm.email || ''}
                  onChange={(e) => handleSettingsChange('email', e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-hours">
                  Working Hours
                </label>
                <input
                  id="s-hours"
                  type="text"
                  className="ts-input"
                  value={settingsForm.hours || ''}
                  onChange={(e) => handleSettingsChange('hours', e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-tag">
                  Company Tagline
                </label>
                <input
                  id="s-tag"
                  type="text"
                  className="ts-input"
                  value={settingsForm.tagline || ''}
                  onChange={(e) => handleSettingsChange('tagline', e.target.value)}
                />
              </div>
            </div>

            {/* Homepage Text */}
            <h6 className="mb-2">Homepage Text</h6>
            <div className="row g-3 mb-4">
              <div className="col-12">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-htitle">
                  Main Top Headline
                </label>
                <input
                  id="s-htitle"
                  type="text"
                  className="ts-input"
                  value={settingsForm.heroTitle || ''}
                  onChange={(e) => handleSettingsChange('heroTitle', e.target.value)}
                />
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-hdesc">
                  Top Intro Paragraph
                </label>
                <textarea
                  id="s-hdesc"
                  rows="2"
                  className="ts-input"
                  value={settingsForm.heroDescription || ''}
                  onChange={(e) => handleSettingsChange('heroDescription', e.target.value)}
                ></textarea>
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-ahead">
                  About Section Heading
                </label>
                <input
                  id="s-ahead"
                  type="text"
                  className="ts-input"
                  value={settingsForm.aboutHeading || ''}
                  onChange={(e) => handleSettingsChange('aboutHeading', e.target.value)}
                />
              </div>
              <div className="col-12">
                <label className="form-label small fw-semibold mb-1" htmlFor="s-abody">
                  About Section Story
                </label>
                <textarea
                  id="s-abody"
                  rows="3"
                  className="ts-input"
                  value={settingsForm.aboutBody || ''}
                  onChange={(e) => handleSettingsChange('aboutBody', e.target.value)}
                ></textarea>
              </div>
            </div>

            <button type="submit" className="btn-ts-primary" disabled={settingsSaving}>
              <i className="bi bi-check-lg"></i>
              <span>{settingsSaving ? 'Saving Changes...' : 'Save Website Settings & Theme'}</span>
            </button>
          </form>
        )}

        {/* TAB 5: SECURITY & AUDIT LOG */}
        {activeTab === 'security' && (
          <div className="row g-4">
            <div className="col-lg-6">
              <form onSubmit={handleChangePassword} className="bg-white rounded-3 border p-4">
                <h5 className="mb-1">Update Admin Password</h5>
                <p className="small text-muted mb-3">
                  Changing your password automatically signs out all older sessions. Use at least 10
                  characters with uppercase, lowercase, a number, and a symbol.
                </p>

                <div className="mb-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="sec-user">
                    Admin Username
                  </label>
                  <input
                    id="sec-user"
                    type="text"
                    className="ts-input"
                    value={pwForm.newUsername}
                    onChange={(e) => setPwForm((p) => ({ ...p, newUsername: e.target.value }))}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="sec-cur">
                    Current Password *
                  </label>
                  <input
                    id="sec-cur"
                    type="password"
                    className="ts-input"
                    value={pwForm.currentPassword}
                    onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="sec-new">
                    New Strong Password *
                  </label>
                  <input
                    id="sec-new"
                    type="password"
                    className="ts-input"
                    placeholder="Min 10 chars, A-Z, a-z, 0-9, symbol"
                    value={pwForm.newPassword}
                    onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label small fw-semibold mb-1" htmlFor="sec-conf">
                    Confirm New Password *
                  </label>
                  <input
                    id="sec-conf"
                    type="password"
                    className="ts-input"
                    value={pwForm.confirmPassword}
                    onChange={(e) => setPwForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                    required
                  />
                </div>

                <button type="submit" className="btn-ts-primary w-100" disabled={pwSaving}>
                  <i className="bi bi-shield-check"></i>
                  <span>{pwSaving ? 'Updating...' : 'Save New Credentials'}</span>
                </button>
              </form>
            </div>

            <div className="col-lg-6">
              <div className="bg-white rounded-3 border p-4 h-100">
                <h5 className="mb-1">Security Activity Log</h5>
                <p className="small text-muted mb-3">
                  Recent logins, failed attempts, and admin changes protected by rate-limiting &
                  lockout.
                </p>
                {auditLogs.length === 0 ? (
                  <p className="small text-muted mb-0">No activity recorded yet.</p>
                ) : (
                  <div className="d-flex flex-column gap-2" style={{ maxHeight: '380px', overflowY: 'auto' }}>
                    {auditLogs.map((log) => (
                      <div
                        key={log.id}
                        className="p-2 rounded border small ts-inquiry-text"
                        style={{ background: '#fafcff', fontSize: '0.78rem' }}
                      >
                        <div className="d-flex flex-wrap justify-content-between gap-1">
                          <strong
                            className={
                              log.event.includes('failed') ? 'text-danger' : 'text-dark'
                            }
                          >
                            {log.event}
                          </strong>
                          <span className="text-muted">
                            {log.created_at ? new Date(log.created_at).toLocaleString() : ''}
                          </span>
                        </div>
                        <div className="text-muted ts-inquiry-text">
                          User: {log.actor || '—'} • IP: {log.ip || '—'} • {log.details}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;
