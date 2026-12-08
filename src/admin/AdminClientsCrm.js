import React, { useState, useEffect, useCallback } from 'react';
import { API_BASE, parseJsonSafe } from '../config';
import { resolveImageUrl } from '../context/SiteContext';

const STAGES = [
  'Planning & Site Prep',
  'Foundation',
  'Walling & Slab',
  'Roofing',
  'Plumbing & Wiring',
  'Finishing & Painting',
  'Completed & Handover',
];

const AdminClientsCrm = ({ onAuthError, onNotify }) => {
  const [clients, setClients] = useState([]);
  const [clientProjects, setClientProjects] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [busy, setBusy] = useState(false);

  // Create Client Project form
  const [projForm, setProjForm] = useState({
    title: '',
    clientId: '',
    clientName: '',
    location: '',
    stage: STAGES[0],
    progress: 10,
    leadEngineer: 'Eng. Sowade Sharif',
    budgetSummary: '',
    targetDate: '',
  });

  // Post Progress Update (Photo or Video) per project
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [updateForm, setUpdateForm] = useState({
    title: '',
    note: '',
    stage: '',
    progress: '',
    file: null,
  });

  // Reply draft per project
  const [replyDrafts, setReplyDrafts] = useState({});

  // Schedule Meeting form
  const [meetingForm, setMeetingForm] = useState({
    clientId: '',
    clientName: '',
    title: 'Site Progress Walkthrough',
    meetingType: 'WhatsApp Video',
    scheduledDate: '',
    scheduledTime: '10:00 AM',
    locationOrLink: '',
    notes: '',
  });

  const loadCrm = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) return onAuthError();
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const [cRes, pRes, mRes] = await Promise.all([
        fetch(`${API_BASE}/api/admin/clients`, { headers }),
        fetch(`${API_BASE}/api/admin/client-projects`, { headers }),
        fetch(`${API_BASE}/api/admin/meetings`, { headers }),
      ]);
      if (cRes.status === 401 || cRes.status === 403) return onAuthError();
      if (cRes.ok) setClients(await parseJsonSafe(cRes));
      if (pRes.ok) setClientProjects(await parseJsonSafe(pRes));
      if (mRes.ok) setMeetings(await parseJsonSafe(mRes));
    } catch (err) {
      onNotify('error', 'Failed to load client records.');
    }
  }, [onAuthError, onNotify]);

  useEffect(() => {
    loadCrm();
  }, [loadCrm]);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/client-projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(projForm),
      });
      if (res.status === 401 || res.status === 403) return onAuthError();
      const data = await parseJsonSafe(res);
      if (res.ok) {
        onNotify('success', data.message);
        setProjForm({
          title: '',
          clientId: '',
          clientName: '',
          location: '',
          stage: STAGES[0],
          progress: 10,
          leadEngineer: 'Eng. Sowade Sharif',
          budgetSummary: '',
          targetDate: '',
        });
        loadCrm();
      } else {
        onNotify('error', data.message || 'Could not create project.');
      }
    } catch (err) {
      onNotify('error', 'Network error.');
    } finally {
      setBusy(false);
    }
  };

  const handlePostUpdate = async (e, projectId) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const fd = new FormData();
    fd.append('title', updateForm.title);
    fd.append('note', updateForm.note);
    if (updateForm.stage) fd.append('stage', updateForm.stage);
    if (updateForm.progress !== '') fd.append('progress', updateForm.progress);
    if (updateForm.file) fd.append('media', updateForm.file);

    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/client-projects/${projectId}/updates`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (res.status === 401 || res.status === 403) return onAuthError();
      const data = await parseJsonSafe(res);
      if (res.ok) {
        onNotify('success', data.message || 'Progress update posted!');
        setUpdateForm({ title: '', note: '', stage: '', progress: '', file: null });
        setActiveProjectId(null);
        loadCrm();
      } else {
        onNotify('error', data.message || 'Upload failed.');
      }
    } catch (err) {
      onNotify('error', 'Network error uploading progress media.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteUpdate = async (updateId) => {
    if (!window.confirm('Delete this progress update?')) return;
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/api/admin/progress-updates/${updateId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      onNotify('success', 'Progress update removed.');
      loadCrm();
    }
  };

  const handleReplyMessage = async (e, projectId) => {
    e.preventDefault();
    const msg = (replyDrafts[projectId] || '').trim();
    if (!msg) return;
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/api/admin/client-projects/${projectId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ message: msg }),
    });
    if (res.ok) {
      setReplyDrafts((prev) => ({ ...prev, [projectId]: '' }));
      loadCrm();
    }
  };

  const handleScheduleMeeting = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/meetings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(meetingForm),
      });
      const data = await parseJsonSafe(res);
      if (res.ok) {
        onNotify('success', data.message);
        setMeetingForm((p) => ({ ...p, scheduledDate: '', locationOrLink: '', notes: '' }));
        loadCrm();
      } else {
        onNotify('error', data.message || 'Could not schedule meeting.');
      }
    } finally {
      setBusy(false);
    }
  };

  const updateMeetingStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/api/admin/meetings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadCrm();
  };

  const deleteClientProject = async (id) => {
    if (!window.confirm('Delete this client project and all its progress updates?')) return;
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/api/admin/client-projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      onNotify('success', 'Client project deleted.');
      loadCrm();
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* 1. Create New Tracked Client Project */}
      <form onSubmit={handleCreateProject} className="bg-white rounded-3 border p-4">
        <h5 className="mb-1">Start a Tracked Client Project</h5>
        <p className="small text-muted mb-3">
          Creates a private Tracking Code (e.g. <strong>TS-AB1234</strong>) you can share with the
          client or attach directly to their Client Portal account.
        </p>
        <div className="row g-3">
          <div className="col-md-5">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-title">
              Project Name *
            </label>
            <input
              id="cp-title"
              type="text"
              className="ts-input"
              placeholder="e.g. Mr. Kato's 3-Bed House"
              value={projForm.title}
              onChange={(e) => setProjForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-client">
              Assign Registered Client (optional)
            </label>
            <select
              id="cp-client"
              className="ts-input"
              value={projForm.clientId}
              onChange={(e) => setProjForm((p) => ({ ...p, clientId: e.target.value }))}
            >
              <option value="">— Link by code later —</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.email})
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-cname">
              Or Client Name
            </label>
            <input
              id="cp-cname"
              type="text"
              className="ts-input"
              placeholder="Client full name"
              value={projForm.clientName}
              onChange={(e) => setProjForm((p) => ({ ...p, clientName: e.target.value }))}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-loc">
              Site Location
            </label>
            <input
              id="cp-loc"
              type="text"
              className="ts-input"
              placeholder="e.g. Gayaza, Wakiso"
              value={projForm.location}
              onChange={(e) => setProjForm((p) => ({ ...p, location: e.target.value }))}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-stage">
              Current Stage
            </label>
            <select
              id="cp-stage"
              className="ts-input"
              value={projForm.stage}
              onChange={(e) => setProjForm((p) => ({ ...p, stage: e.target.value }))}
            >
              {STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-prog">
              Progress %
            </label>
            <input
              id="cp-prog"
              type="number"
              min="0"
              max="100"
              className="ts-input"
              value={projForm.progress}
              onChange={(e) => setProjForm((p) => ({ ...p, progress: e.target.value }))}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-date">
              Target Finish
            </label>
            <input
              id="cp-date"
              type="date"
              className="ts-input"
              value={projForm.targetDate}
              onChange={(e) => setProjForm((p) => ({ ...p, targetDate: e.target.value }))}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-eng">
              Lead Engineer
            </label>
            <input
              id="cp-eng"
              type="text"
              className="ts-input"
              value={projForm.leadEngineer}
              onChange={(e) => setProjForm((p) => ({ ...p, leadEngineer: e.target.value }))}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1" htmlFor="cp-bud">
              Budget / Payment Note (optional)
            </label>
            <input
              id="cp-bud"
              type="text"
              className="ts-input"
              placeholder="e.g. Stage 1 Foundation cleared"
              value={projForm.budgetSummary}
              onChange={(e) => setProjForm((p) => ({ ...p, budgetSummary: e.target.value }))}
            />
          </div>
          <div className="col-12">
            <button type="submit" className="btn-ts-primary" disabled={busy}>
              <i className="bi bi-plus-circle"></i>
              <span>{busy ? 'Creating...' : 'Create Tracked Project'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* 2. Active Client Projects + Photo/Video Progress Poster + Messages */}
      <div className="bg-white rounded-3 border p-3 p-md-4">
        <h5 className="mb-3">Tracked Client Projects ({clientProjects.length})</h5>
        {clientProjects.length === 0 ? (
          <p className="small text-muted mb-0">
            No client projects created yet. Create one above to generate a Tracking Code.
          </p>
        ) : (
          <div className="d-flex flex-column gap-4">
            {clientProjects.map((cp) => (
              <div key={cp.id} className="ts-inquiry-card">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-2 mb-2">
                  <div style={{ minWidth: 0 }}>
                    <span className="badge bg-dark me-2">{cp.tracking_code}</span>
                    <strong className="ts-inquiry-text">{cp.title}</strong>
                    <div className="small text-muted ts-inquiry-text mt-1">
                      Client: <strong>{cp.client_name || 'Unlinked'}</strong> • {cp.location} •{' '}
                      {cp.stage} ({cp.progress}%)
                    </div>
                  </div>
                  <div className="ts-inquiry-actions" style={{ maxWidth: '340px' }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => {
                        setActiveProjectId(activeProjectId === cp.id ? null : cp.id);
                        setUpdateForm({
                          title: '',
                          note: '',
                          stage: cp.stage,
                          progress: cp.progress,
                          file: null,
                        });
                      }}
                    >
                      <i className="bi bi-camera-video"></i>
                      <span>Post Media</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteClientProject(cp.id)}
                    >
                      <i className="bi bi-trash"></i>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                {/* Upload Progress Update Form */}
                {activeProjectId === cp.id && (
                  <form
                    onSubmit={(e) => handlePostUpdate(e, cp.id)}
                    className="p-3 my-3 rounded-3 bg-white border"
                  >
                    <h6 className="mb-2">Post Site Progress Photo or Video (stored in R2)</h6>
                    <div className="row g-2">
                      <div className="col-md-6">
                        <input
                          type="text"
                          className="ts-input"
                          placeholder="Update title (e.g. Ring beam poured today)"
                          value={updateForm.title}
                          onChange={(e) => setUpdateForm((u) => ({ ...u, title: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="col-md-4">
                        <select
                          className="ts-input"
                          value={updateForm.stage}
                          onChange={(e) => setUpdateForm((u) => ({ ...u, stage: e.target.value }))}
                        >
                          {STAGES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-2">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          className="ts-input"
                          placeholder="%"
                          value={updateForm.progress}
                          onChange={(e) =>
                            setUpdateForm((u) => ({ ...u, progress: e.target.value }))
                          }
                        />
                      </div>
                      <div className="col-12">
                        <textarea
                          rows="2"
                          className="ts-input"
                          placeholder="Engineer note for the client..."
                          value={updateForm.note}
                          onChange={(e) => setUpdateForm((u) => ({ ...u, note: e.target.value }))}
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold mb-1" htmlFor={`upd-media-${cp.id}`}>
                          Attach Photo (JPG/PNG/WebP) or Video (MP4/WebM/MOV, up to 50MB)
                        </label>
                        <input
                          id={`upd-media-${cp.id}`}
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
                          className="ts-input"
                          onChange={(e) =>
                            setUpdateForm((u) => ({ ...u, file: e.target.files[0] || null }))
                          }
                        />
                      </div>
                      <div className="col-12 d-flex gap-2">
                        <button type="submit" className="btn-ts-primary py-2 px-3" disabled={busy}>
                          {busy ? 'Uploading...' : 'Publish Update'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => setActiveProjectId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </form>
                )}

                {/* Existing Updates preview */}
                {cp.updates && cp.updates.length > 0 && (
                  <div className="d-flex flex-wrap gap-2 mt-2 mb-3">
                    {cp.updates.slice(0, 4).map((u) => (
                      <div
                        key={u.id}
                        className="p-2 rounded bg-white border small d-flex align-items-center gap-2"
                      >
                        {u.media_type === 'image' && u.media_url && (
                          <img
                            src={resolveImageUrl(u.media_url)}
                            alt={u.title}
                            style={{ width: '36px', height: '36px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                        )}
                        {u.media_type === 'video' && (
                          <i className="bi bi-film text-primary fs-5"></i>
                        )}
                        <div>
                          <div className="fw-semibold">{u.title}</div>
                          <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                            {u.stage}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm text-danger p-0 ms-1"
                          aria-label="Delete update"
                          onClick={() => handleDeleteUpdate(u.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Client Follow-Up Messages */}
                <div className="mt-2 pt-2 border-top">
                  <div className="small fw-semibold mb-1">
                    Client Messages ({cp.messages?.length || 0})
                  </div>
                  {cp.messages && cp.messages.length > 0 && (
                    <div className="d-flex flex-column gap-1 mb-2" style={{ maxHeight: '140px', overflowY: 'auto' }}>
                      {cp.messages.map((m) => (
                        <div key={m.id} className="small bg-white border rounded px-2 py-1">
                          <strong className="me-1">{m.sender_name}:</strong>
                          <span>{m.message}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <form
                    onSubmit={(e) => handleReplyMessage(e, cp.id)}
                    className="d-flex gap-2"
                  >
                    <input
                      type="text"
                      className="ts-input py-1"
                      placeholder="Reply to client on this project..."
                      value={replyDrafts[cp.id] || ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [cp.id]: e.target.value }))
                      }
                    />
                    <button type="submit" className="btn-ts-dark py-1 px-3">
                      Reply
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Meetings & Site Visits + Registered Client Records */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="bg-white rounded-3 border p-4 h-100">
            <h5 className="mb-3">Meetings & Site Visits ({meetings.length})</h5>
            <form onSubmit={handleScheduleMeeting} className="row g-2 mb-4 pb-3 border-bottom">
              <div className="col-sm-6">
                <select
                  className="ts-input"
                  value={meetingForm.clientId}
                  onChange={(e) => setMeetingForm((m) => ({ ...m, clientId: e.target.value }))}
                >
                  <option value="">Select Registered Client</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-sm-6">
                <select
                  className="ts-input"
                  value={meetingForm.meetingType}
                  onChange={(e) => setMeetingForm((m) => ({ ...m, meetingType: e.target.value }))}
                >
                  <option value="WhatsApp Video">WhatsApp Video</option>
                  <option value="Site Visit">Site Visit</option>
                  <option value="Phone Call">Phone Call</option>
                  <option value="Office Meeting">Office Meeting</option>
                </select>
              </div>
              <div className="col-sm-6">
                <input
                  type="text"
                  className="ts-input"
                  placeholder="Meeting Title"
                  value={meetingForm.title}
                  onChange={(e) => setMeetingForm((m) => ({ ...m, title: e.target.value }))}
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  type="date"
                  className="ts-input"
                  value={meetingForm.scheduledDate}
                  onChange={(e) =>
                    setMeetingForm((m) => ({ ...m, scheduledDate: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  type="text"
                  className="ts-input"
                  placeholder="Time (e.g. 2:00 PM)"
                  value={meetingForm.scheduledTime}
                  onChange={(e) =>
                    setMeetingForm((m) => ({ ...m, scheduledTime: e.target.value }))
                  }
                />
              </div>
              <div className="col-sm-6">
                <input
                  type="text"
                  className="ts-input"
                  placeholder="Site address or call link"
                  value={meetingForm.locationOrLink}
                  onChange={(e) =>
                    setMeetingForm((m) => ({ ...m, locationOrLink: e.target.value }))
                  }
                />
              </div>
              <div className="col-12">
                <button type="submit" className="btn-ts-primary py-2 px-3 w-100" disabled={busy}>
                  Schedule Meeting
                </button>
              </div>
            </form>

            <div className="d-flex flex-column gap-2">
              {meetings.map((mt) => (
                <div key={mt.id} className="ts-inquiry-card small">
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <strong className="ts-inquiry-text">
                      {mt.title} ({mt.client_name || 'Client'})
                    </strong>
                    <span className="ts-badge-status ts-badge-scheduled flex-shrink-0">{mt.status}</span>
                  </div>
                  <div className="text-primary ts-inquiry-text mt-1" style={{ fontSize: '0.76rem' }}>
                    {mt.meeting_type} • {mt.scheduled_date} {mt.scheduled_time}
                  </div>
                  {mt.notes && <div className="text-muted ts-inquiry-text mt-1">{mt.notes}</div>}
                  <div className="ts-inquiry-actions mt-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => updateMeetingStatus(mt.id, 'scheduled')}
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-success"
                      onClick={() => updateMeetingStatus(mt.id, 'completed')}
                    >
                      Done
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger ts-action-full-sm"
                      onClick={() => updateMeetingStatus(mt.id, 'cancelled')}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Registered Client Accounts Directory */}
        <div className="col-lg-6">
          <div className="bg-white rounded-3 border p-3 p-md-4 h-100">
            <h5 className="mb-3">Registered Client Records ({clients.length})</h5>
            {clients.length === 0 ? (
              <p className="small text-muted mb-0">
                Clients who create accounts on <code>/portal</code> will appear here.
              </p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {clients.map((c) => (
                  <div key={c.id} className="ts-inquiry-card small">
                    <div className="fw-bold ts-inquiry-text">{c.name}</div>
                    <div className="ts-inquiry-text">
                      {c.email} {c.phone ? `• ${c.phone}` : ''}
                    </div>
                    {c.location && <div className="text-muted ts-inquiry-text">Location: {c.location}</div>}
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                      Joined {c.created_at ? new Date(c.created_at).toLocaleDateString() : ''}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminClientsCrm;
