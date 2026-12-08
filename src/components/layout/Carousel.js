import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES, COMPANY_STATS } from '../../data/siteData';

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  return (
    <>
      <section className="ts-hero" aria-label="Featured engineering highlights">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`ts-hero-slide${idx === activeIndex ? ' active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-hidden={idx !== activeIndex}
          />
        ))}
        <div className="ts-hero-overlay" />

        <div className="container">
          <div className="ts-hero-content">
            <span className="ts-eyebrow">
              <i className="bi bi-patch-check-fill"></i>
              {current.eyebrow}
            </span>
            <h1 className="ts-hero-title">{current.title}</h1>
            <p className="ts-hero-desc">{current.description}</p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/contact" className="btn-ts-primary">
                <span>Request Free Quote</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
              <Link to="/project" className="btn-ts-outline-light">
                <i className="bi bi-grid-3x3-gap"></i>
                <span>Explore Projects</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="ts-hero-dots" role="group" aria-label="Slide controls">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              className={`ts-hero-dot${idx === activeIndex ? ' active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show slide ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>
      </section>

      <div className="ts-stats-strip">
        <div className="container">
          <div className="ts-stats-card">
            <div className="row g-3 g-md-4 text-center text-md-start">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label} className="col-6 col-lg-3">
                  <div className="ts-stat-num">{stat.value}</div>
                  <div className="ts-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Carousel;
