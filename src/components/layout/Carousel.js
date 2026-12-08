import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSite, resolveImageUrl } from '../../context/SiteContext';

const Carousel = () => {
  const { settings, projects } = useSite();
  const featured = projects.slice(0, 3);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (featured.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const safeIdx = activeIdx % Math.max(1, featured.length);
  const current = featured[safeIdx] || featured[0];

  return (
    <section className="ts-split-hero ts-blueprint-bg" aria-label="Triple S Building Overview">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-6">
            <span className="ts-eyebrow">
              <i className="bi bi-patch-check-fill"></i>
              {settings.heroEyebrow}
            </span>

            <h1 className="ts-hero-title">{settings.heroTitle}</h1>

            <p className="ts-hero-desc">{settings.heroDescription}</p>

            <div className="d-flex flex-wrap gap-2">
              <Link to="/contact" className="btn-ts-primary">
                <span>Book Free Site Visit</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
              <Link to="/project" className="btn-ts-outline-light">
                <i className="bi bi-grid-3x3-gap"></i>
                <span>See Our Work</span>
              </Link>
            </div>

            <div className="ts-hero-metrics">
              <div>
                <div className="ts-hero-metric-val">10+ Yrs</div>
                <div className="ts-hero-metric-lbl">Building in Uganda</div>
              </div>
              <div>
                <div className="ts-hero-metric-val">120+</div>
                <div className="ts-hero-metric-lbl">Finished Sites</div>
              </div>
              <div>
                <div className="ts-hero-metric-val">100%</div>
                <div className="ts-hero-metric-lbl">Honest Supervision</div>
              </div>
            </div>
          </div>

          {current && (
            <div className="col-lg-6">
              <div className="ts-showcase-frame">
                <img
                  src={resolveImageUrl(current.image)}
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

              {featured.length > 1 && (
                <div className="ts-thumb-strip" role="group" aria-label="Featured builds">
                  {featured.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`ts-thumb-btn${idx === safeIdx ? ' active' : ''}`}
                      aria-label={`Preview ${item.title}`}
                      aria-current={idx === safeIdx ? 'true' : undefined}
                    >
                      <img src={resolveImageUrl(item.image)} alt={item.title} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Carousel;
