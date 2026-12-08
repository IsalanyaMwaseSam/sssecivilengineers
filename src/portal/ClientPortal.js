import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE, parseJsonSafe } from '../config';
import { resolveImageUrl } from '../context/SiteContext';
import LightboxModal from '../components/common/LightboxModal';

const STAGES = [
  'Planning & Site Prep',
  'Foundation',
  'Walling & Slab',
  'Roofing',
  'Plumbing & Wiring',
  'Finishing & Painting',
  'Completed & Handover',
];

const ClientPortal = () => {
  const [token, setToken] = useState(() => localStorage.getItem('client_token') || '');
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    trackingCode: '',
    website: '',
  });
  const [authBusy, setAuthBusy] = useState(false);
  const [notice, setNotice] = useState({ type: '', text: '' });

  // Portal state
  const [client, setClient] = useState(null);
  const [projects, setProjects] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [linkCode, setLinkCode] = useState('');
  const [messageDrafts, setMessageDrafts] = useState({});
  const [meetingForm, setMeetingForm] = useState({
    projectId: '',
    title: 'Site Progress Walkthrough',
    meetingType: 'WhatsApp Video',
    scheduledDate: '',
    scheduledTime: '10:00 AM',
    notes: '',
  });
  const [previewImg, setPreviewImg] = useState(null);

  const loadPortal = useCallback(async (activeToken) => {
    if (!activeToken) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/client/dashboard`, {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('client_token');
        setToken('');
        setClient(null);
        return;
      }
      if (res.ok) {
        const data = await parseJsonSafe(res);
        setClient(data.client);
        setProjects(Array.isArray(data.projects) ? data.projects : []);
        setMeetings(Array.isArray(data.meetings) ? data.meetings : []);
      }
    } catch (err) {
      setNotice({ type: 'error', text: 'Could not reach the portal server right now.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) loadPortal(token);
  }, [token, loadPortal]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    setNotice({ type: '', text: '' });
    try {
      const endpoint = authMode === 'register' ? '/api/client/register' : '/api/client/login';
      const payload =
        authMode === 'register'
          ? authForm
          : { email: authForm.email, password: authForm.password };

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data.token) {
        localStorage.setItem('client_token', data.token);
        setToken(data.token);
        setNotice({ type: 'success', text: data.message || 'Welcome to your Client Portal!' });
      } else {
        setNotice({ type: 'error', text: data.message || 'Authentication failed.' });
      }
    } catch (err) {
      setNotice({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLinkProject = async (e) => {
    e.preventDefault();
    if (!linkCode.trim()) return;
    setNotice({ type: '', text: '' });
    try {
      const res = await fetch(`${API_BASE}/api/client/link-project`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ trackingCode: linkCode }),
      });
      const data = await parseJsonSafe(res);
      if (res.ok) {
        setLinkCode('');
        setNotice({ type: 'success', text: data.message });
        loadPortal(token);
      } else {
        setNotice({ type: 'error', text: data.message || 'Could not link project.' });
      }
    } catch (err) {
      setNotice({ type: 'error', text: 'Network error.' });
    }
  };

  const handleSendMessage = async (e, projectId) => {
    e.preventDefault();
    const text = (messageDrafts[projectId] || '').trim();
    if (!text) return;
    try {
      const res = await fetch(`${API_BASE}/api/client/projects/${projectId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ message: text }),
      });
      if (res.ok) {
        setMessageDrafts((prev) => ({ ...prev, [projectId]: '' }));
        loadPortal(token);
      }
    } catch (err) {
      setNotice({ type: 'error', text: 'Could not send message.' });
    }
  };

  const handleRequestMeeting = async (e) => {
    e.preventDefault();
    setNotice({ type: '', text: '' });
    try {
      const res = await fetch(`${API_BASE}/api/client/meetings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(meetingForm),
      });
      const data = await parseJsonSafe(res);
      if (res.ok) {
        setNotice({ type: 'success', text: data.message });
        setMeetingForm((prev) => ({ ...prev, scheduledDate: '', notes: '' }));
        loadPortal(token);
      } else {
        setNotice({ type: 'error', text: data.message || 'Could not request meeting.' });
      }
    } catch (err) {
      setNotice({ type: 'error', text: 'Network error.' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('client_token');
    setToken('');
    setClient(null);
    setProjects([]);
    setMeetings([]);
  };

  // NOT LOGGED IN: Auth Screen
  if (!token) {
    return (
      <section className="ts-admin-shell d-flex align-items-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-5">
              <div className="bg-white rounded-3 border p-4 p-md-5" style={{ boxShadow: 'var(--ts-shadow-md)' }}>
                <div className="text-center mb-4">
                  <div
                    className="ts-brand-mark mx-auto mb-3"
                    style={{ width: '48px', height: '48px', fontSize: '1.25rem' }}
                  >
                    <i className="bi bi-person-badge-fill"></i>
                  </div>
                  <h3 className="mb-1">Client Portal</h3>
                  <p className="small text-muted mb-0">
                    Follow your building progress, site photos, videos, and meetings from anywhere.
                  </p>
                </div>

                <div className="d-flex gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`ts-filter-pill flex-grow-1${authMode === 'login' ? ' active' : ''}`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className={`ts-filter-pill flex-grow-1${authMode === 'register' ? ' active' : ''}`}
                  >
                    Create Account
                  </button>
                </div>

                {notice.text && (
                  <div
                    className={`alert ${
                      notice.type === 'success' ? 'alert-success' : 'alert-danger'
                    } py-2 px-3 small mb-3`}
                  >
                    {notice.text}
                  </div>
                )}

                <form onSubmit={handleAuthSubmit}>
                  <div style={{ display: 'none' }} aria-hidden="true">
                    <input
                      type="text"
                      value={authForm.website}
                      onChange={(e) => setAuthForm((p) => ({ ...p, website: e.target.value }))}
                    />
                  </div>

                  {authMode === 'register' && (
                    <>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold mb-1" htmlFor="cl-name">
                          Full Name *
                        </label>
                        <input
                          id="cl-name"
                          type="text"
                          className="ts-input"
                          placeholder="Your full name"
                          value={authForm.name}
                          onChange={(e) => setAuthForm((p) => ({ ...p, name: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="row g-2 mb-3">
                        <div className="col-sm-6">
                          <label className="form-label small fw-semibold mb-1" htmlFor="cl-phone">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="cl-phone"
                            type="tel"
                            className="ts-input"
                            placeholder="+256 7XX..."
                            value={authForm.phone}
                            onChange={(e) => setAuthForm((p) => ({ ...p, phone: e.target.value }))}
                          />
                        </div>
                        <div className="col-sm-6">
                          <label className="form-label small fw-semibold mb-1" htmlFor="cl-loc">
                            Country / City
                          </label>
                          <input
                            id="cl-loc"
                            type="text"
                            className="ts-input"
                            placeholder="e.g. Kampala / UK"
                            value={authForm.location}
                            onChange={(e) => setAuthForm((p) => ({ ...p, location: e.target.value }))}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="mb-3">
                    <label className="form-label small fw-semibold mb-1" htmlFor="cl-email">
                      Email Address *
                    </label>
                    <input
                      id="cl-email"
                      type="email"
                      className="ts-input"
                      placeholder="you@example.com"
                      value={authForm.email}
                      onChange={(e) => setAuthForm((p) => ({ ...p, email: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold mb-1" htmlFor="cl-pw">
                      Password *
                    </label>
                    <input
                      id="cl-pw"
                      type="password"
                      className="ts-input"
                      placeholder={
                        authMode === 'register'
                          ? 'Min 8 chars, uppercase, lowercase & number'
                          : 'Your password'
                      }
                      value={authForm.password}
                      onChange={(e) => setAuthForm((p) => ({ ...p, password: e.target.value }))}
                      required
                    />
                  </div>

                  {authMode === 'register' && (
                    <div className="mb-3">
                      <label className="form-label small fw-semibold mb-1" htmlFor="cl-code">
                        Project Tracking Code (optional)
                      </label>
                      <input
                        id="cl-code"
                        type="text"
                        className="ts-input"
                        placeholder="e.g. TS-AB1234 (if given by our engineer)"
                        value={authForm.trackingCode}
                        onChange={(e) =>
                          setAuthForm((p) => ({ ...p, trackingCode: e.target.value }))
                        }
                      />
                    </div>
                  )}

                  <button type="submit" className="btn-ts-primary w-100 mt-1" disabled={authBusy}>
                    <span>
                      {authBusy
                        ? 'Please wait...'
                        : authMode === 'register'
                        ? 'Create My Client Account'
                        : 'Sign In to Portal'}
                    </span>
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </form>

                <div className="text-center mt-4 pt-3 border-top small text-muted">
                  Just have a tracking code?{' '}
                  <Link to="/track" className="text-primary fw-semibold">
                    Check Quick Progress Here
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // LOGGED IN: Client Dashboard
  return (
    <section className="ts-admin-shell">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <span className="ts-eyebrow mb-1">Client Portal</span>
            <h2 className="mb-0">Welcome, {client?.name || 'Client'}</h2>
            <p className="small text-muted mb-0">
              {client?.email} {client?.phone ? `• ${client.phone}` : ''}
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <form onSubmit={handleLinkProject} className="d-flex gap-2">
              <input
                type="text"
                className="ts-input py-1"
                style={{ width: '185px' }}
                placeholder="Link code (TS-...)"
                value={linkCode}
                onChange={(e) => setLinkCode(e.target.value)}
              />
              <button type="submit" className="btn-ts-dark py-1 px-3">
                Link Project
              </button>
            </form>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm fw-semibold px-3"
              style={{ borderRadius: '9px' }}
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </div>
        </div>

        {notice.text && (
          <div
            className={`alert ${
              notice.type === 'success' ? 'alert-success' : 'alert-danger'
            } py-2 px-3 small mb-4`}
          >
            {notice.text}
          </div>
        )}

        {loading && (
          <div className="bg-white rounded-3 border p-4 text-center small text-muted mb-4">
            Loading your project updates...
          </div>
        )}

        <div className="row g-4">
          {/* Left: Projects + Progress Updates + Messaging */}
          <div className="col-lg-8">
            {projects.length === 0 ? (
              <div className="bg-white rounded-3 border p-4 p-md-5 text-center">
                <div className="fs-1 text-primary mb-2">
                  <i className="bi bi-building-check"></i>
                </div>
                <h5>No Project Linked Yet</h5>
                <p className="small text-muted mb-3 mx-auto" style={{ maxWidth: '460px' }}>
                  If our engineer gave you a tracking code (like <strong>TS-AB1234</strong>), enter
                  it in the box above to link your site. Or book a consultation to start your build!
                </p>
                <Link to="/contact" className="btn-ts-primary">
                  Book a Free Consultation
                </Link>
              </div>
            ) : (
              <div className="d-flex flex-column gap-4">
                {projects.map((proj) => {
                  const stageIdx = Math.max(0, STAGES.indexOf(proj.stage));
                  return (
                    <div
                      key={proj.id}
                      className="bg-white rounded-3 border p-4"
                      style={{ boxShadow: 'var(--ts-shadow-sm)' }}
                    >
                      <div className="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-3">
                        <div>
                          <span className="badge bg-dark me-2">{proj.tracking_code}</span>
                          <span className="ts-badge-status ts-badge-replied">{proj.status}</span>
                          <h4 className="mt-2 mb-1">{proj.title}</h4>
                          <div className="small text-muted">
                            <i className="bi bi-geo-alt-fill text-primary me-1"></i>
                            {proj.location || 'Uganda'} • Engineer:{' '}
                            <strong>{proj.lead_engineer}</strong>
                          </div>
                        </div>
                        <div className="text-md-end">
                          <div className="fs-4 fw-bold text-primary">{proj.progress}%</div>
                          <div className="small text-muted">{proj.stage}</div>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="progress mb-3" style={{ height: '10px', borderRadius: '999px' }}>
                        <div
                          className="progress-bar bg-primary"
                          role="progressbar"
                          style={{ width: `${proj.progress}%` }}
                          aria-valuenow={proj.progress}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        />
                      </div>

                      {/* Stage pills */}
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {STAGES.map((st, idx) => (
                          <span
                            key={st}
                            className="px-2 py-1 rounded-pill"
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 600,
                              background:
                                idx <= stageIdx ? 'var(--ts-amber-soft)' : '#f1f5f9',
                              color: idx <= stageIdx ? 'var(--ts-ink)' : '#94a3b8',
                            }}
                          >
                            {idx < stageIdx ? '✓ ' : ''}
                            {st}
                          </span>
                        ))}
                      </div>

                      {(proj.budget_summary || proj.target_date || proj.notes) && (
                        <div className="p-3 rounded-3 bg-light border small mb-4">
                          {proj.budget_summary && (
                            <div>
                              <strong>Budget / Payment Note:</strong> {proj.budget_summary}
                            </div>
                          )}
                          {proj.target_date && (
                            <div>
                              <strong>Target Handover:</strong> {proj.target_date}
                            </div>
                          )}
                          {proj.notes && <div className="text-muted mt-1">{proj.notes}</div>}
                        </div>
                      )}

                      {/* Site Progress Feed (Photos + Videos) */}
                      <h6 className="mb-3">
                        <i className="bi bi-camera-reels text-primary me-2"></i>
                        Site Progress Updates ({proj.updates?.length || 0})
                      </h6>
                      {!proj.updates || proj.updates.length === 0 ? (
                        <p className="small text-muted mb-4">
                          No site photos or videos posted yet. Updates from your engineer will
                          appear here.
                        </p>
                      ) : (
                        <div className="d-flex flex-column gap-3 mb-4">
                          {proj.updates.map((u) => {
                            const mediaSrc = u.media_url ? resolveImageUrl(u.media_url) : '';
                            return (
                              <div
                                key={u.id}
                                className="p-3 rounded-3 border"
                                style={{ background: '#fafcff' }}
                              >
                                <div className="d-flex flex-wrap justify-content-between gap-2 mb-1">
                                  <strong>{u.title}</strong>
                                  <span className="small text-muted">
                                    {u.created_at ? new Date(u.created_at).toLocaleDateString() : ''}
                                  </span>
                                </div>
                                {u.stage && (
                                  <div className="small text-primary fw-semibold mb-2">
                                    Stage: {u.stage}
                                  </div>
                                )}
                                {u.note && <p className="small mb-2">{u.note}</p>}

                                {u.media_type === 'image' && mediaSrc && (
                                  <img
                                    src={mediaSrc}
                                    alt={u.title}
                                    className="img-fluid rounded-3 border"
                                    style={{
                                      maxHeight: '280px',
                                      objectFit: 'cover',
                                      cursor: 'pointer',
                                    }}
                                    onClick={() =>
                                      setPreviewImg({
                                        src: mediaSrc,
                                        title: u.title,
                                        category: u.stage,
                                        subtitle: u.note,
                                      })
                                    }
                                  />
                                )}

                                {u.media_type === 'video' && mediaSrc && (
                                  <video
                                    controls
                                    playsInline
                                    preload="metadata"
                                    className="w-100 rounded-3 border bg-dark"
                                    style={{ maxHeight: '360px' }}
                                    src={mediaSrc}
                                  />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Direct Follow-up Messages */}
                      <div className="pt-3 border-top">
                        <h6 className="mb-2">
                          <i className="bi bi-chat-dots text-primary me-2"></i>
                          Direct Follow-Up With Your Engineer
                        </h6>
                        <div
                          className="d-flex flex-column gap-2 mb-3 p-2 rounded bg-light"
                          style={{ maxHeight: '220px', overflowY: 'auto' }}
                        >
                          {!proj.messages || proj.messages.length === 0 ? (
                            <span className="small text-muted p-2">
                              Have a question about your build? Write to your engineer below.
                            </span>
                          ) : (
                            proj.messages.map((m) => (
                              <div
                                key={m.id}
                                className={`p-2 rounded small ${
                                  m.sender_role === 'client'
                                    ? 'bg-white border ms-4'
                                    : 'text-white me-4'
                                }`}
                                style={
                                  m.sender_role !== 'client'
                                    ? { background: 'var(--ts-ink)' }
                                    : undefined
                                }
                              >
                                <div className="fw-semibold" style={{ fontSize: '0.72rem' }}>
                                  {m.sender_name}
                                </div>
                                <div>{m.message}</div>
                              </div>
                            ))
                          )}
                        </div>
                        <form
                          onSubmit={(e) => handleSendMessage(e, proj.id)}
                          className="d-flex gap-2"
                        >
                          <input
                            type="text"
                            className="ts-input"
                            placeholder="Ask a question or leave a note for your engineer..."
                            value={messageDrafts[proj.id] || ''}
                            onChange={(e) =>
                              setMessageDrafts((prev) => ({ ...prev, [proj.id]: e.target.value }))
                            }
                          />
                          <button type="submit" className="btn-ts-primary px-3">
                            Send
                          </button>
                        </form>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Meetings & Site Visits */}
          <div className="col-lg-4">
            <div className="bg-white rounded-3 border p-4 mb-4">
              <h6 className="mb-3">
                <i className="bi bi-calendar2-week text-primary me-2"></i>
                Request a Meeting / Video Call
              </h6>
              <form onSubmit={handleRequestMeeting} className="d-flex flex-column gap-2">
                {projects.length > 0 && (
                  <select
                    className="ts-input"
                    value={meetingForm.projectId}
                    onChange={(e) =>
                      setMeetingForm((p) => ({ ...p, projectId: e.target.value }))
                    }
                  >
                    <option value="">General Project Meeting</option>
                    {projects.map((pr) => (
                      <option key={pr.id} value={pr.id}>
                        {pr.title}
                      </option>
                    ))}
                  </select>
                )}
                <select
                  className="ts-input"
                  value={meetingForm.meetingType}
                  onChange={(e) =>
                    setMeetingForm((p) => ({ ...p, meetingType: e.target.value }))
                  }
                >
                  <option value="WhatsApp Video">WhatsApp Video Walkthrough</option>
                  <option value="Site Visit">Physical Site Visit</option>
                  <option value="Phone Call">Phone Call</option>
                  <option value="Office Meeting">Office Meeting (Nansana)</option>
                </select>
                <input
                  type="date"
                  className="ts-input"
                  value={meetingForm.scheduledDate}
                  onChange={(e) =>
                    setMeetingForm((p) => ({ ...p, scheduledDate: e.target.value }))
                  }
                  required
                />
                <input
                  type="text"
                  className="ts-input"
                  placeholder="Preferred time (e.g. 10:00 AM EAT)"
                  value={meetingForm.scheduledTime}
                  onChange={(e) =>
                    setMeetingForm((p) => ({ ...p, scheduledTime: e.target.value }))
                  }
                />
                <textarea
                  rows="2"
                  className="ts-input"
                  placeholder="What would you like to discuss?"
                  value={meetingForm.notes}
                  onChange={(e) => setMeetingForm((p) => ({ ...p, notes: e.target.value }))}
                />
                <button type="submit" className="btn-ts-primary w-100">
                  Request Meeting
                </button>
              </form>
            </div>

            <div className="bg-white rounded-3 border p-4">
              <h6 className="mb-3">Your Meetings ({meetings.length})</h6>
              {meetings.length === 0 ? (
                <p className="small text-muted mb-0">No meetings scheduled yet.</p>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {meetings.map((mt) => (
                    <div key={mt.id} className="p-2 rounded border bg-light small">
                      <div className="d-flex justify-content-between align-items-center">
                        <strong>{mt.title}</strong>
                        <span className="ts-badge-status ts-badge-scheduled">{mt.status}</span>
                      </div>
                      <div className="text-primary fw-semibold" style={{ fontSize: '0.76rem' }}>
                        {mt.meeting_type} • {mt.scheduled_date} {mt.scheduled_time}
                      </div>
                      {mt.location_or_link && (
                        <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                          Location/Link: {mt.location_or_link}
                        </div>
                      )}
                      {mt.notes && <div className="text-muted mt-1">{mt.notes}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <LightboxModal item={previewImg} onClose={() => setPreviewImg(null)} />
    </section>
  );
};

export default ClientPortal;
