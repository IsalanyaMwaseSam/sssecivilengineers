import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import LightboxModal from '../components/common/LightboxModal';
import { API_BASE, parseJsonSafe } from '../config';
import { resolveImageUrl } from '../context/SiteContext';

const TrackProject = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [previewImg, setPreviewImg] = useState(null);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch(
        `${API_BASE}/api/track/${encodeURIComponent(code.trim().toUpperCase())}`
      );
      const data = await parseJsonSafe(res);
      if (res.ok && data.project) {
        setResult(data);
      } else {
        setError(data.message || 'No project found with that tracking code.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        title="Track Your Build Live"
        breadcrumb="Track Progress"
        subtitle="Enter the project code given by your Triple S engineer to check stage progress, site photos, and videos."
      />

      <section className="ts-section ts-section-surface">
        <div className="container">
          <div className="mx-auto" style={{ maxWidth: '680px' }}>
            <form
              onSubmit={handleLookup}
              className="bg-white rounded-3 border p-4 mb-4"
              style={{ boxShadow: 'var(--ts-shadow-sm)' }}
            >
              <label htmlFor="track-code-input" className="form-label small fw-semibold mb-2">
                Enter Your Project Code (e.g. TS-AB1234)
              </label>
              <div className="d-flex flex-column flex-sm-row gap-2">
                <input
                  id="track-code-input"
                  type="text"
                  className="ts-input text-uppercase"
                  placeholder="TS-XXXX"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                />
                <button type="submit" className="btn-ts-primary px-4" disabled={loading}>
                  {loading ? 'Checking...' : 'Track Now'}
                </button>
              </div>
              <div className="small text-muted mt-2">
                Want to book meetings and message your engineer directly?{' '}
                <Link to="/portal" className="text-primary fw-semibold">
                  Sign in to Client Portal →
                </Link>
              </div>
            </form>

            {error && (
              <div className="alert alert-warning small py-2 px-3" role="alert">
                {error}
              </div>
            )}

            {result && (
              <div className="bg-white rounded-3 border p-4" style={{ boxShadow: 'var(--ts-shadow-md)' }}>
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                  <div>
                    <span className="badge bg-dark me-2">{result.project.tracking_code}</span>
                    <h4 className="mt-2 mb-1">{result.project.title}</h4>
                    <div className="small text-muted">
                      <i className="bi bi-geo-alt-fill text-primary me-1"></i>
                      {result.project.location} • Lead Engineer:{' '}
                      <strong>{result.project.lead_engineer}</strong>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="fs-3 fw-bold text-primary">{result.project.progress}%</div>
                    <div className="small fw-semibold">{result.project.stage}</div>
                  </div>
                </div>

                <div className="progress mb-4" style={{ height: '10px', borderRadius: '999px' }}>
                  <div
                    className="progress-bar bg-primary"
                    style={{ width: `${result.project.progress}%` }}
                  />
                </div>

                <h6 className="mb-3">Recent Site Photos & Videos ({result.updates.length})</h6>
                {result.updates.length === 0 ? (
                  <p className="small text-muted mb-0">No site updates posted yet.</p>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {result.updates.map((u) => {
                      const src = u.media_url ? resolveImageUrl(u.media_url) : '';
                      return (
                        <div key={u.id} className="p-3 rounded-3 border bg-light">
                          <div className="d-flex justify-content-between gap-2 mb-1">
                            <strong>{u.title}</strong>
                            <span className="small text-muted">
                              {u.created_at ? new Date(u.created_at).toLocaleDateString() : ''}
                            </span>
                          </div>
                          {u.note && <p className="small mb-2">{u.note}</p>}
                          {u.media_type === 'image' && src && (
                            <img
                              src={src}
                              alt={u.title}
                              className="img-fluid rounded-3 border"
                              style={{ maxHeight: '280px', cursor: 'pointer' }}
                              onClick={() =>
                                setPreviewImg({ src, title: u.title, category: u.stage, subtitle: u.note })
                              }
                            />
                          )}
                          {u.media_type === 'video' && src && (
                            <video
                              controls
                              playsInline
                              preload="metadata"
                              className="w-100 rounded-3 border bg-dark"
                              style={{ maxHeight: '360px' }}
                              src={src}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <LightboxModal item={previewImg} onClose={() => setPreviewImg(null)} />
    </>
  );
};

export default TrackProject;
