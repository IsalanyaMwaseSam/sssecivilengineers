import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from './data/siteData';
import { useSite } from './context/SiteContext';

const CompanyProfile = () => {
  const { settings, projects, teamMembers } = useSite();

  return (
    <section className="ts-section bg-light">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4 d-print-none">
          <Link to="/about" className="btn-ts-dark py-2 px-3">
            <i className="bi bi-arrow-left"></i>
            <span>Back to Website</span>
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-ts-primary py-2 px-4"
          >
            <i className="bi bi-file-earmark-pdf-fill"></i>
            <span>Download / Print Company Profile (PDF)</span>
          </button>
        </div>

        <article
          className="bg-white rounded-3 border p-4 p-md-5 mx-auto"
          style={{ maxWidth: '900px', boxShadow: 'var(--ts-shadow-md)' }}
        >
          {/* Header */}
          <div className="pb-4 mb-4 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div className="d-flex align-items-center gap-3">
              <img
                src="/img/expendables-logo.jpg"
                alt="Expendables Civil Engineers Ltd Logo"
                style={{ width: '72px', height: '72px', objectFit: 'contain', borderRadius: '8px' }}
              />
              <div>
                <div className="small fw-bold text-primary text-uppercase mb-1">
                  Official Company Profile
                </div>
                <h2 className="mb-1">{settings.companyName}</h2>
                <p className="small text-muted mb-0">{settings.tagline}</p>
              </div>
            </div>
            <div className="small text-md-end">
              <div><strong>Location:</strong> {settings.location}</div>
              <div><strong>Phone:</strong> {settings.phoneDisplay}</div>
              <div><strong>WhatsApp:</strong> {settings.whatsappDisplay}</div>
              {settings.email && <div><strong>Email:</strong> {settings.email}</div>}
            </div>
          </div>

          {/* Overview */}
          <div className="mb-4">
            <h5 className="text-primary mb-2">1. Who We Are</h5>
            <p className="small mb-0">{settings.aboutBody}</p>
          </div>

          {/* Core Services */}
          <div className="mb-4">
            <h5 className="text-primary mb-2">2. Core Building & Engineering Services</h5>
            <div className="row g-3">
              {SERVICES.map((s) => (
                <div key={s.id} className="col-md-6">
                  <div className="p-3 rounded border h-100">
                    <h6 className="mb-1">{s.title}</h6>
                    <p className="small text-muted mb-0">{s.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div className="mb-4">
            <h5 className="text-primary mb-2">3. Selected Completed Projects</h5>
            <div className="table-responsive">
              <table className="table table-sm table-bordered small mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Project</th>
                    <th>Location</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.slice(0, 8).map((p) => (
                    <tr key={p.id}>
                      <td className="fw-semibold">{p.title}</td>
                      <td>{p.location}</td>
                      <td>{p.category}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Leadership */}
          <div className="mb-4">
            <h5 className="text-primary mb-2">4. Key Engineering Leadership</h5>
            <div className="row g-2">
              {teamMembers.map((m) => (
                <div key={m.name} className="col-sm-6">
                  <div className="p-2 rounded bg-light border small">
                    <strong>{m.name}</strong> — <span className="text-primary">{m.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-top small text-muted d-flex justify-content-between flex-wrap gap-2">
            <span>{settings.companyName} • {settings.location}</span>
            <span>Working Hours: {settings.hours}</span>
          </div>
        </article>
      </div>
    </section>
  );
};

export default CompanyProfile;
