import React, { useState } from 'react';

const BeforeAfterSlider = () => {
  const [position, setPosition] = useState(50);

  return (
    <section className="ts-section">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-5">
            <span className="ts-eyebrow">Renovation & Finishing</span>
            <h2 className="ts-section-heading">
              See the Difference From <span className="text-primary">Structure to Finish</span>
            </h2>
            <p className="small text-muted mb-3">
              Drag the handle left or right to compare an active construction site with the clean,
              finished building delivered by our engineers.
            </p>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-check-circle-fill text-primary"></i>
                <span>Neat plastering, weatherproof paint & stone cladding</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-check-circle-fill text-primary"></i>
                <span>Modern roofing, gutters & clean drainage</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-check-circle-fill text-primary"></i>
                <span>Compound pavers, lighting & perimeter walls</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-7">
            <div
              className="position-relative rounded-3 overflow-hidden border"
              style={{
                height: '340px',
                userSelect: 'none',
                boxShadow: 'var(--ts-shadow-lg)',
              }}
            >
              {/* After (Full background) */}
              <img
                src="/img/IMG-20240623-WA0157.jpg"
                alt="Finished home exterior by Triple S"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />

              {/* Before (Clipped overlay) */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `inset(0 ${100 - position}% 0 0)`,
                }}
              >
                <img
                  src="/img/IMG-20240623-WA0006.jpg"
                  alt="Under construction site stage"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Labels */}
              <span
                className="position-absolute top-0 start-0 m-3 px-2 py-1 rounded-pill text-white fw-semibold"
                style={{ fontSize: '0.72rem', background: 'rgba(11, 18, 33, 0.8)' }}
              >
                During Construction
              </span>
              <span
                className="position-absolute top-0 end-0 m-3 px-2 py-1 rounded-pill text-white fw-semibold"
                style={{ fontSize: '0.72rem', background: 'var(--ts-amber)' }}
              >
                Completed Finish
              </span>

              {/* Divider Line & Handle */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${position}%`,
                  width: '3px',
                  background: '#fff',
                  transform: 'translateX(-50%)',
                  pointerEvents: 'none',
                  boxShadow: '0 0 12px rgba(0,0,0,0.4)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: '#fff',
                    color: '#0b1221',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
                    fontSize: '0.9rem',
                  }}
                >
                  <i className="bi bi-arrows-expand-vertical" style={{ transform: 'rotate(90deg)' }}></i>
                </div>
              </div>

              {/* Accessible Range Input Overlay (mouse + touch friendly) */}
              <input
                type="range"
                min="5"
                max="95"
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="Compare before and after construction photos"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'ew-resize',
                  margin: 0,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
