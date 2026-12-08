import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../../data/siteData';

const PROJECT_TYPES = [
  {
    id: 'residential',
    label: 'Residential Home',
    deliverables: ['Structural frame & masonry', 'Roofing, plumbing & wiring', 'Interior & exterior finishing'],
    baseWeeks: 20,
  },
  {
    id: 'commercial',
    label: 'Commercial / Apartments',
    deliverables: ['Reinforced concrete engineering', 'Multi-unit MEP installations', 'Fire & drainage compliance'],
    baseWeeks: 32,
  },
  {
    id: 'renovation',
    label: 'Renovation & Remodel',
    deliverables: ['Structural inspection & repairs', 'Modern ceilings, tiling & paint', 'Plumbing & electrical upgrades'],
    baseWeeks: 8,
  },
  {
    id: 'architecture',
    label: 'Architectural Plans & BOQ',
    deliverables: ['2D floor & site plans', '3D exterior visualizations', 'Detailed Bill of Quantities'],
    baseWeeks: 3,
  },
  {
    id: 'pool-compound',
    label: 'Pool, Cladding & Compound',
    deliverables: ['Waterproof pool shell & filtration', 'Natural stone cladding', 'Paved driveway & landscaping'],
    baseWeeks: 10,
  },
];

const SCALES = [
  { id: 'compact', label: 'Compact', mult: 0.75, desc: 'Small plot / 1–2 units' },
  { id: 'standard', label: 'Standard', mult: 1.0, desc: '3–4 bedroom / mid-size' },
  { id: 'large', label: 'Large / Multi-Storey', mult: 1.5, desc: 'Executive / multi-level' },
];

const FINISHES = [
  { id: 'standard', label: 'Standard Quality', note: 'Durable, cost-effective local & regional materials' },
  { id: 'executive', label: 'Executive Finish', note: 'Upgraded tiles, gypsum ceilings, stone accents' },
  { id: 'luxury', label: 'Signature Luxury', note: 'Bespoke architectural detailing, pools & smart lighting' },
];

const ProjectEstimator = () => {
  const [typeId, setTypeId] = useState('residential');
  const [scaleId, setScaleId] = useState('standard');
  const [finishId, setFinishId] = useState('executive');

  const selectedType = PROJECT_TYPES.find((t) => t.id === typeId);
  const selectedScale = SCALES.find((s) => s.id === scaleId);
  const selectedFinish = FINISHES.find((f) => f.id === finishId);

  const estWeeksMin = Math.max(2, Math.round(selectedType.baseWeeks * selectedScale.mult * 0.85));
  const estWeeksMax = Math.max(estWeeksMin + 2, Math.round(selectedType.baseWeeks * selectedScale.mult * 1.15));

  const formatDuration = (minW, maxW) => {
    if (maxW < 8) return `${minW} – ${maxW} Weeks`;
    const minM = Math.max(1, Math.round(minW / 4));
    const maxM = Math.max(minM + 1, Math.round(maxW / 4));
    return `${minM} – ${maxM} Months`;
  };

  const whatsappText = encodeURIComponent(
    `Hello Triple S Civil Engineers! I would like a quote for: ${selectedType.label} (${selectedScale.label} scale, ${selectedFinish.label}).`
  );

  return (
    <section className="ts-section ts-section-surface">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '600px' }}>
          <span className="ts-eyebrow">Interactive Scope Planner</span>
          <h2 className="ts-section-heading">
            Plan Your <span className="text-primary">Project Scope</span> in Seconds
          </h2>
          <p className="ts-section-sub mx-auto mb-0">
            Configure your project type, scale, and finish level to see expected timelines and send
            your scope straight to our engineers.
          </p>
        </div>

        <div className="ts-estimator-card">
          <div className="row g-0">
            {/* Selector side */}
            <div className="col-lg-7 p-4">
              <div className="mb-4">
                <div className="small fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>
                  1. Project Type
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTypeId(t.id)}
                      className={`ts-choice-btn${typeId === t.id ? ' active' : ''}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <div className="small fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>
                  2. Project Scale
                </div>
                <div className="row g-2">
                  {SCALES.map((s) => (
                    <div key={s.id} className="col-sm-4">
                      <button
                        type="button"
                        onClick={() => setScaleId(s.id)}
                        className={`ts-choice-btn w-100${scaleId === s.id ? ' active' : ''}`}
                      >
                        <div>{s.label}</div>
                        <div className="fw-normal text-muted" style={{ fontSize: '0.72rem' }}>
                          {s.desc}
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="small fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>
                  3. Finish Level
                </div>
                <div className="row g-2">
                  {FINISHES.map((f) => (
                    <div key={f.id} className="col-sm-4">
                      <button
                        type="button"
                        onClick={() => setFinishId(f.id)}
                        className={`ts-choice-btn w-100${finishId === f.id ? ' active' : ''}`}
                      >
                        <div>{f.label}</div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Output side */}
            <div className="col-lg-5">
              <div className="ts-estimator-summary">
                <div>
                  <span
                    className="d-inline-block px-2 py-1 rounded-pill mb-3 fw-semibold"
                    style={{
                      fontSize: '0.7rem',
                      background: 'rgba(217, 119, 6, 0.2)',
                      color: '#fbbf24',
                    }}
                  >
                    ESTIMATED ROADMAP
                  </span>

                  <h5 className="text-white mb-1">{selectedType.label}</h5>
                  <p className="small mb-3" style={{ color: '#94a3b8' }}>
                    {selectedScale.label} • {selectedFinish.label}
                  </p>

                  <div
                    className="p-3 rounded-3 mb-3"
                    style={{
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                      Typical Timeline
                    </div>
                    <div className="fs-5 fw-bold text-white">
                      {formatDuration(estWeeksMin, estWeeksMax)}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#cbd5e1' }}>
                      {selectedFinish.note}
                    </div>
                  </div>

                  <div className="small fw-semibold text-white mb-2">Included Engineering Scope:</div>
                  <ul className="list-unstyled small mb-4 d-flex flex-column gap-1" style={{ color: '#cbd5e1' }}>
                    {selectedType.deliverables.map((d) => (
                      <li key={d} className="d-flex align-items-center gap-2">
                        <i className="bi bi-check2-circle text-primary"></i>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="d-flex flex-column gap-2">
                  <a
                    href={`${COMPANY_INFO.whatsappUrl}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ts-whatsapp w-100"
                  >
                    <i className="fab fa-whatsapp"></i>
                    <span>Send Scope on WhatsApp</span>
                  </a>
                  <Link to="/contact" className="btn-ts-outline-light w-100">
                    <i className="bi bi-file-earmark-text"></i>
                    <span>Request Detailed Written BOQ</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectEstimator;
