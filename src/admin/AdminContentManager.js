import React, { useState } from 'react';
import { API_BASE, parseJsonSafe } from '../config';
import { useSite, resolveImageUrl } from '../context/SiteContext';

const AdminContentManager = ({ onAuthError, onNotify }) => {
  const { housePlans, testimonials, teamMembers, refreshSiteData } = useSite();
  const [busy, setBusy] = useState(false);

  const [planForm, setPlanForm] = useState({
    title: '',
    bedrooms: '',
    plotSize: '',
    estimatedTime: '',
    estimatedBudget: '',
    description: '',
    file: null,
  });

  const [reviewForm, setReviewForm] = useState({
    name: '',
    project: '',
    rating: 5,
    quote: '',
    file: null,
  });

  const [teamForm, setTeamForm] = useState({
    name: '',
    role: '',
    whatsapp: '',
    bio: '',
    file: null,
  });

  const postFormData = async (endpoint, fields, onSuccess) => {
    const token = localStorage.getItem('token');
    if (!token) return onAuthError();

    const fd = new FormData();
    Object.entries(fields).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') {
        fd.append(k === 'file' ? 'image' : k, v);
      }
    });

    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (res.status === 401 || res.status === 403) return onAuthError();
      const data = await parseJsonSafe(res);
      if (res.ok) {
        onNotify('success', data.message || 'Saved!');
        onSuccess();
        refreshSiteData();
      } else {
        onNotify('error', data.message || 'Failed to save.');
      }
    } catch (err) {
      onNotify('error', 'Network error.');
    } finally {
      setBusy(false);
    }
  };

  const deleteItem = async (endpoint, label) => {
    if (!window.confirm(`Delete this ${label}?`)) return;
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401 || res.status === 403) return onAuthError();
    if (res.ok) {
      onNotify('success', `${label} removed.`);
      refreshSiteData();
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* 1. HOUSE PLANS CMS */}
      <div className="bg-white rounded-3 border p-4">
        <h5 className="mb-3">House Plans Catalogue ({housePlans.length})</h5>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            postFormData('/api/house-plans', planForm, () =>
              setPlanForm({
                title: '',
                bedrooms: '',
                plotSize: '',
                estimatedTime: '',
                estimatedBudget: '',
                description: '',
                file: null,
              })
            );
          }}
          className="row g-2 mb-4 pb-3 border-bottom"
        >
          <div className="col-md-4">
            <input
              type="text"
              className="ts-input"
              placeholder="Plan Title * (e.g. 3-Bed Bungalow)"
              value={planForm.title}
              onChange={(e) => setPlanForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="ts-input"
              placeholder="Rooms (e.g. 3 Bedrooms • 2 Baths)"
              value={planForm.bedrooms}
              onChange={(e) => setPlanForm((p) => ({ ...p, bedrooms: e.target.value }))}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="ts-input"
              placeholder="Plot Size (e.g. Fits 50 × 100 ft)"
              value={planForm.plotSize}
              onChange={(e) => setPlanForm((p) => ({ ...p, plotSize: e.target.value }))}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="ts-input"
              placeholder="Build Time (e.g. 4 – 6 Months)"
              value={planForm.estimatedTime}
              onChange={(e) => setPlanForm((p) => ({ ...p, estimatedTime: e.target.value }))}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="ts-input"
              placeholder="Budget Guide (e.g. UGX 110M – 160M)"
              value={planForm.estimatedBudget}
              onChange={(e) => setPlanForm((p) => ({ ...p, estimatedBudget: e.target.value }))}
            />
          </div>
          <div className="col-md-4">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="ts-input"
              onChange={(e) => setPlanForm((p) => ({ ...p, file: e.target.files[0] || null }))}
            />
          </div>
          <div className="col-12">
            <input
              type="text"
              className="ts-input"
              placeholder="Short plain description..."
              value={planForm.description}
              onChange={(e) => setPlanForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
          <div className="col-12">
            <button type="submit" className="btn-ts-primary py-2 px-3" disabled={busy}>
              Add House Plan
            </button>
          </div>
        </form>

        <div className="row g-3">
          {housePlans.map((hp) => (
            <div key={hp.id} className="col-md-6 col-lg-3">
              <div className="p-2 rounded border bg-light small h-100 d-flex flex-column">
                <img
                  src={resolveImageUrl(hp.image)}
                  alt={hp.title}
                  className="rounded mb-2"
                  style={{ height: '100px', objectFit: 'cover', width: '100%' }}
                />
                <strong>{hp.title}</strong>
                <div className="text-muted flex-grow-1">{hp.plotSize}</div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger mt-2"
                  onClick={() => deleteItem(`/api/house-plans/${hp.id}`, 'House Plan')}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. CLIENT REVIEWS CMS */}
      <div className="bg-white rounded-3 border p-4">
        <h5 className="mb-3">Client Reviews ({testimonials.length})</h5>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            postFormData('/api/testimonials', reviewForm, () =>
              setReviewForm({ name: '', project: '', rating: 5, quote: '', file: null })
            );
          }}
          className="row g-2 mb-4 pb-3 border-bottom"
        >
          <div className="col-md-4">
            <input
              type="text"
              className="ts-input"
              placeholder="Client Name *"
              value={reviewForm.name}
              onChange={(e) => setReviewForm((r) => ({ ...r, name: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="ts-input"
              placeholder="Project (e.g. House in Kira)"
              value={reviewForm.project}
              onChange={(e) => setReviewForm((r) => ({ ...r, project: e.target.value }))}
            />
          </div>
          <div className="col-md-4">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="ts-input"
              onChange={(e) => setReviewForm((r) => ({ ...r, file: e.target.files[0] || null }))}
            />
          </div>
          <div className="col-12">
            <textarea
              rows="2"
              className="ts-input"
              placeholder="What did the client say? *"
              value={reviewForm.quote}
              onChange={(e) => setReviewForm((r) => ({ ...r, quote: e.target.value }))}
              required
            />
          </div>
          <div className="col-12">
            <button type="submit" className="btn-ts-primary py-2 px-3" disabled={busy}>
              Add Client Review
            </button>
          </div>
        </form>

        <div className="row g-3">
          {testimonials.map((t) => (
            <div key={t.id || t.name} className="col-md-6">
              <div className="p-3 rounded border bg-light small d-flex justify-content-between gap-2">
                <div>
                  <strong>{t.name}</strong> <span className="text-muted">({t.project})</span>
                  <p className="mb-0 mt-1">“{t.quote}”</p>
                </div>
                {t.id && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger align-self-start"
                    onClick={() => deleteItem(`/api/testimonials/${t.id}`, 'Review')}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. TEAM MEMBERS CMS */}
      <div className="bg-white rounded-3 border p-4">
        <h5 className="mb-3">Team Members ({teamMembers.length})</h5>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            postFormData('/api/team', teamForm, () =>
              setTeamForm({ name: '', role: '', whatsapp: '', bio: '', file: null })
            );
          }}
          className="row g-2 mb-4 pb-3 border-bottom"
        >
          <div className="col-md-3">
            <input
              type="text"
              className="ts-input"
              placeholder="Engineer Name *"
              value={teamForm.name}
              onChange={(e) => setTeamForm((t) => ({ ...t, name: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="ts-input"
              placeholder="Role * (e.g. Site Engineer)"
              value={teamForm.role}
              onChange={(e) => setTeamForm((t) => ({ ...t, role: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="ts-input"
              placeholder="WhatsApp (optional, 256...)"
              value={teamForm.whatsapp}
              onChange={(e) => setTeamForm((t) => ({ ...t, whatsapp: e.target.value }))}
            />
          </div>
          <div className="col-md-3">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="ts-input"
              onChange={(e) => setTeamForm((t) => ({ ...t, file: e.target.files[0] || null }))}
            />
          </div>
          <div className="col-12">
            <input
              type="text"
              className="ts-input"
              placeholder="Short bio..."
              value={teamForm.bio}
              onChange={(e) => setTeamForm((t) => ({ ...t, bio: e.target.value }))}
            />
          </div>
          <div className="col-12">
            <button type="submit" className="btn-ts-primary py-2 px-3" disabled={busy}>
              Add Team Member
            </button>
          </div>
        </form>

        <div className="row g-3">
          {teamMembers.map((m) => (
            <div key={m.id || m.name} className="col-sm-6 col-lg-3">
              <div className="p-2 rounded border bg-light small h-100 d-flex flex-column">
                <img
                  src={resolveImageUrl(m.image)}
                  alt={m.name}
                  className="rounded mb-2"
                  style={{ height: '100px', objectFit: 'cover', objectPosition: 'top', width: '100%' }}
                />
                <strong>{m.name}</strong>
                <div className="text-primary flex-grow-1">{m.role}</div>
                {m.id && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger mt-2"
                    onClick={() => deleteItem(`/api/team/${m.id}`, 'Team Member')}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminContentManager;
