import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import ProcessTimeline from './components/common/ProcessTimeline';
import { COMPANY_STATS } from './data/siteData';
import { useSite } from './context/SiteContext';

const VALUES = [
  {
    icon: 'bi-shield-check',
    title: 'Strong & Safe Work',
    text: 'We use proper cement mixes, tested steel bars, and right foundation depths — never cutting corners.',
  },
  {
    icon: 'bi-calendar2-check',
    title: 'Finished on Time',
    text: 'We agree on a realistic schedule and send you regular site photos so you always know how work is moving.',
  },
  {
    icon: 'bi-cash-stack',
    title: 'Honest Budgeting',
    text: 'Every bag of cement, iron sheet, and labour cost is written down clearly before we begin.',
  },
  {
    icon: 'bi-award',
    title: 'Neat Finishing',
    text: 'Clean walls, straight tiles, leak-free roofs, safe wiring, and smart compound work you will be proud of.',
  },
];

const About = () => {
  const { settings } = useSite();

  return (
    <>
      <PageHero
        title="About Us"
        breadcrumb="About"
        subtitle="Honest builders and civil engineers helping families and businesses build across Uganda."
      />

      <section className="ts-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="ts-eyebrow">Who We Are</span>
              <h2 className="ts-section-heading">{settings.aboutHeading}</h2>
              <p className="mb-3">{settings.aboutBody}</p>
              <p className="text-muted small mb-4">
                Based in {settings.location}, {settings.companyName} handles everything under one
                team — house plans, foundations, walling, roofing, plumbing, electrical wiring,
                stone cladding, swimming pools, and compound paving.
              </p>

              <div className="row g-3 mb-4">
                {COMPANY_STATS.map((stat) => (
                  <div key={stat.label} className="col-6">
                    <div className="p-3 rounded-3 border bg-light">
                      <div className="ts-stat-num">{stat.value}</div>
                      <div className="ts-stat-label">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-2">
                <Link to="/contact" className="btn-ts-primary">
                  <span>Book a Free Site Visit</span>
                  <i className="bi bi-arrow-right"></i>
                </Link>
                <Link to="/company-profile" className="btn-ts-dark">
                  <i className="bi bi-file-earmark-pdf"></i>
                  <span>Company Profile (PDF)</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <img
                src="/img/IMG-20240623-WA0246.jpg"
                alt="Triple S civil engineer supervising structural steelwork on site"
                className="img-fluid w-100 rounded-3"
                style={{
                  height: '400px',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                  boxShadow: 'var(--ts-shadow-lg)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ts-section ts-section-surface">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
            <span className="ts-eyebrow">Why Clients Trust Us</span>
            <h2 className="ts-section-heading">
              How We Protect Your <span className="text-primary">Investment</span>
            </h2>
          </div>

          <div className="row g-4">
            {VALUES.map((val) => (
              <div key={val.title} className="col-sm-6 col-lg-3">
                <div className="ts-card p-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3 text-primary fs-5"
                    style={{ width: '44px', height: '44px', background: 'var(--ts-amber-soft)' }}
                  >
                    <i className={`bi ${val.icon}`}></i>
                  </div>
                  <h6>{val.title}</h6>
                  <p className="small text-muted mb-0">{val.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />
    </>
  );
};

export default About;
