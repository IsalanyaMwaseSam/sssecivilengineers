import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, COMPANY_INFO } from '../../data/siteData';

const FEATURED = PROJECTS.slice(0, 3);

const Carousel = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FEATURED.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = FEATURED[activeIdx];

  return (
    <section className="ts-split-hero ts-blueprint-bg" aria-label="Triple S Engineering Overview">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          {/* Left: Clean Editorial Intro */}
          <div className="col-lg-6">
            <span className="ts-eyebrow">
              <i className="bi bi-patch-check-fill"></i>
              Civil Engineering & Construction • Uganda
            </span>

            <h1 className="ts-hero-title">
              Precision Civil Engineering, Built to Endure Generations.
            </h1>

            <p className="ts-hero-desc">
              {COMPANY_INFO.name} designs, constructs, and renovates residential villas,
              commercial complexes, plumbing & electrical systems, and architectural finishes
              across Kampala, Wakiso, and Uganda.
            </p>

            <div className="d-flex flex-wrap gap-2">
              <Link to="/contact" className="btn-ts-primary">
                <span>Request Free Quote</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
              <Link to="/project" className="btn-ts-outline-light">
                <i className="bi bi-grid-3x3-gap"></i>
                <span>View Projects</span>
              </Link>
            </div>

            <div className="ts-hero-metrics">
              <div>
                <div className="ts-hero-metric-val">10+ Yrs</div>
                <div className="ts-hero-metric-lbl">Field Experience</div>
              </div>
              <div>
                <div className="ts-hero-metric-val">120+</div>
                <div className="ts-hero-metric-lbl">Completed Builds</div>
              </div>
              <div>
                <div className="ts-hero-metric-val">6 Core</div>
                <div className="ts-hero-metric-lbl">Specialties</div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Project Showcase Frame */}
          <div className="col-lg-6">
            <div className="ts-showcase-frame">
              <img
                src={current.image}
                alt={current.title}
                className="ts-showcase-main-img"
              />
              <div className="ts-showcase-caption">
                <div className="d-flex align-items-center justify-content-between gap-2">
                  <div>
                    <div className="small fw-bold text-white">{current.title}</div>
                    <div className="small" style={{ color: '#cbd5e1', fontSize: '0.78rem' }}>
                      <i className="bi bi-geo-alt-fill text-primary me-1"></i>
                      {current.location}
                    </div>
                  </div>
                  <span
                    className="px-2 py-1 rounded-pill fw-semibold"
                    style={{
                      fontSize: '0.68rem',
                      background: 'rgba(217, 119, 6, 0.22)',
                      color: '#fbbf24',
                    }}
                  >
                    {current.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="ts-thumb-strip" role="group" aria-label="Featured builds">
              {FEATURED.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`ts-thumb-btn${idx === activeIdx ? ' active' : ''}`}
                  aria-label={`Preview ${item.title}`}
                  aria-current={idx === activeIdx ? 'true' : undefined}
                >
                  <img src={item.image} alt={item.title} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
