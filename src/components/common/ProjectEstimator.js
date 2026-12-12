import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

const PROJECT_TYPES = [
  {
    id: 'residential',
    label: 'Family House',
    deliverables: ['Strong foundation & walls', 'Roofing, plumbing & wiring', 'Plaster, tiles & painting'],
    baseWeeks: 20,
  },
  {
    id: 'commercial',
    label: 'Rentals / Apartments',
    deliverables: ['Strong concrete frame & slab', 'Plumbing & power per unit', 'Drainage & neat finishing'],
    baseWeeks: 32,
  },
  {
    id: 'renovation',
    label: 'Renovation & Repairs',
    deliverables: ['Fix cracks & roof leaks', 'New tiles, ceilings & paint', 'Updated pipes & wiring'],
    baseWeeks: 8,
  },
  {
    id: 'architecture',
    label: 'House Plan & Cost List',
    deliverables: ['Clear 2D floor & site plans', '3D preview pictures', 'Full material & labour cost list'],
    baseWeeks: 3,
  },
  {
    id: 'pool-compound',
    label: 'Compound, Cladding & Pool',
    deliverables: ['Paved compound & gate wall', 'Natural stone cladding', 'Custom swimming pool'],
    baseWeeks: 10,
  },
];

const SCALES = [
  { id: 'compact', label: 'Small / Starter', mult: 0.75, desc: '1–2 bedrooms or small plot' },
  { id: 'standard', label: 'Medium / Family', mult: 1.0, desc: '3–4 bedrooms or standard build' },
  { id: 'large', label: 'Large / Storey', mult: 1.5, desc: 'Two-storey or apartment block' },
];

const FINISHES = [
  { id: 'standard', label: 'Standard', note: 'Strong, neat, and budget-friendly materials' },
  { id: 'executive', label: 'Modern / Executive', note: 'Gypsum ceilings, quality tiles & stone accents' },
  { id: 'luxury', label: 'High-End / Luxury', note: 'Custom kitchens, pools & premium finishing' },
];

const ProjectEstimator = () => {
  const { whatsappUrl } = useSite();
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
    `Hello Triple S Expendables Civil Engineers Ltd! I want a free consultation & cost estimate for: ${selectedType.label} (${selectedScale.label}, ${selectedFinish.label} finish).`
  );

  return (
    <section className="ts-section ts-section-surface">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '600px' }}>
          <span className="ts-eyebrow">Plan Your Build</span>
          <h2 className="ts-section-heading">
            Estimate Your <span className="text-primary">Building Time</span> & What Is Included
          </h2>
          <p className="ts-section-sub mx-auto mb-0">
            Pick what you want to build below, then send it directly to our engineer for a free
            detailed budget.
          </p>
        </div>

        <div className="ts-estimator-card">
          <div className="row g-0">
            <div className="col-lg-7 p-4">
              <div className="mb-4">
                <div className="small fw-bold text-uppercase text-muted mb-2" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>
                  1. What do you want to build?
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
                  2. How big is the project?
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
                  3. Finishing style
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
                    YOUR BUILD PLAN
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
                      Estimated Time to Finish
                    </div>
                    <div className="fs-5 fw-bold text-white">
                      {formatDuration(estWeeksMin, estWeeksMax)}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#cbd5e1' }}>
                      {selectedFinish.note}
                    </div>
                  </div>

                  <div className="small fw-semibold text-white mb-2">What we handle for you:</div>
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
                    href={`${whatsappUrl}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ts-whatsapp w-100"
                  >
                    <i className="fab fa-whatsapp"></i>
                    <span>Send This on WhatsApp</span>
                  </a>
                  <Link to="/contact" className="btn-ts-outline-light w-100">
                    <i className="bi bi-calendar2-check"></i>
                    <span>Book Free Consultation</span>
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
