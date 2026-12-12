import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

const Footer = () => {
  const [showTop, setShowTop] = useState(false);
  const { settings, whatsappUrl } = useSite();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="ts-footer pt-5">
        <div className="container pb-5">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <Link to="/" className="ts-brand mb-3">
                <img
                  src="/img/expendables-logo.jpg"
                  alt="Expendables Civil Engineers Ltd Logo"
                  className="ts-brand-logo-img"
                />
                <span>
                  {settings.shortName}
                  <span className="ts-brand-sub">{settings.companyName}</span>
                </span>
              </Link>
              <p className="mb-3 small" style={{ color: '#94a3b8' }}>
                {settings.tagline} We build homes, commercial buildings, house plans, plumbing,
                electrical work, and renovations across Uganda.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ts-whatsapp py-2 px-3 small"
                >
                  <i className="fab fa-whatsapp"></i>
                  <span>WhatsApp Us</span>
                </a>
                <a href={settings.phoneHref} className="btn-ts-outline-light py-2 px-3 small">
                  <i className="bi bi-telephone"></i>
                  <span>Call Office</span>
                </a>
              </div>
            </div>

            <div className="col-lg-2 col-6">
              <h5>Pages</h5>
              <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/service">Our Services</Link></li>
                <li><Link to="/project">Our Work</Link></li>
                <li><Link to="/gallery">Photo Gallery</Link></li>
              </ul>
            </div>

            <div className="col-lg-2 col-6">
              <h5>Quick Links</h5>
              <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
                <li><Link to="/portal">Client Portal</Link></li>
                <li><Link to="/track">Track Your Build</Link></li>
                <li><Link to="/team">Our Team</Link></li>
                <li><Link to="/company-profile">Company Profile (PDF)</Link></li>
                <li><Link to="/contact">Book Consultation</Link></li>
                <li><Link to="/admin/login">Admin Login</Link></li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h5>Talk to Us</h5>
              <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
                <li className="d-flex align-items-start gap-2">
                  <i className="bi bi-geo-alt-fill text-primary mt-1"></i>
                  <span>{settings.location}</span>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <i className="bi bi-telephone-fill text-primary mt-1"></i>
                  <a href={settings.phoneHref}>{settings.phoneDisplay}</a>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <i className="fab fa-whatsapp text-success mt-1"></i>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    {settings.whatsappDisplay}
                  </a>
                </li>
                {settings.email && (
                  <li className="d-flex align-items-start gap-2">
                    <i className="bi bi-envelope-fill text-primary mt-1"></i>
                    <a href={`mailto:${settings.email}`}>{settings.email}</a>
                  </li>
                )}
                <li className="d-flex align-items-start gap-2">
                  <i className="bi bi-clock-fill text-primary mt-1"></i>
                  <span>{settings.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="ts-footer-bottom py-3">
          <div className="container">
            <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 text-center text-md-start">
              <p className="mb-0">
                &copy; {new Date().getFullYear()}{' '}
                <strong className="text-white">{settings.companyName}</strong>. All Rights Reserved.
              </p>
              <p className="mb-0">
                Website by{' '}
                <a
                  href="https://stechnologies.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary fw-semibold"
                >
                  SamTouch Technologies
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="ts-back-to-top d-none d-md-inline-flex"
          aria-label="Back to top"
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      )}

      {/* Mobile Quick-Action Bottom Dock */}
      <nav className="ts-mobile-dock d-md-none" aria-label="Quick contact actions">
        <a href={settings.phoneHref} className="ts-dock-btn">
          <i className="bi bi-telephone-fill"></i>
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ts-dock-btn ts-dock-btn-wa"
        >
          <i className="fab fa-whatsapp"></i>
          <span>WhatsApp</span>
        </a>
        <Link to="/contact" className="ts-dock-btn ts-dock-btn-quote">
          <i className="bi bi-calendar2-check"></i>
          <span>Consult</span>
        </Link>
      </nav>
    </>
  );
};

export default Footer;
