import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COMPANY_INFO } from '../../data/siteData';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/service', label: 'Services' },
  { to: '/project', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/team', label: 'Team' },
  { to: '/testimonial', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Utility Bar (Desktop) */}
      <div className="ts-topbar py-2 d-none d-lg-block">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-4">
              <span>
                <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                {COMPANY_INFO.location}
              </span>
              <a href={COMPANY_INFO.phoneHref}>
                <i className="bi bi-telephone-fill text-primary me-2"></i>
                {COMPANY_INFO.phoneDisplay}
              </a>
              <span>
                <i className="bi bi-clock-fill text-primary me-2"></i>
                {COMPANY_INFO.hours}
              </span>
            </div>
            <div className="d-flex align-items-center gap-3">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="d-inline-flex align-items-center gap-1"
              >
                <i className="fab fa-whatsapp text-success"></i>
                <span>WhatsApp</span>
              </a>
              <span className="opacity-25">|</span>
              <Link to="/admin/login" className="d-inline-flex align-items-center gap-1">
                <i className="bi bi-shield-lock"></i>
                <span>Admin</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation */}
      <header className="ts-navbar-wrap">
        <div className="container">
          <nav className="navbar navbar-expand-lg navbar-dark py-2 px-0">
            <Link to="/" className="ts-brand">
              <span className="ts-brand-mark">
                <i className="bi bi-building"></i>
              </span>
              <span>
                TRIPLE S CIVIL ENGINEERS
                <span className="ts-brand-sub">Expendable Civil Engineers Ltd</span>
              </span>
            </Link>

            <button
              className="ts-mobile-toggle d-lg-none"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
            </button>

            <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
              <div className="navbar-nav ms-auto align-items-lg-center gap-1 py-3 py-lg-0">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `nav-link ts-nav-link${isActive ? ' active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}

                <div className="d-flex flex-column flex-lg-row gap-2 ms-lg-3 mt-2 mt-lg-0">
                  <Link to="/contact" className="btn-ts-primary py-2 px-3">
                    <span>Get A Quote</span>
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                  <Link
                    to="/admin/login"
                    className="btn-ts-outline-light py-2 px-3 d-lg-none"
                  >
                    <i className="bi bi-shield-lock"></i>
                    <span>Admin Portal</span>
                  </Link>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
