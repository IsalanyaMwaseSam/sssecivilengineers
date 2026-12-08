import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import ProcessTimeline from './components/common/ProcessTimeline';
import { COMPANY_INFO, COMPANY_STATS } from './data/siteData';

const VALUES = [
  {
    icon: 'bi-shield-check',
    title: 'Structural Safety First',
    text: 'Every foundation, reinforcement beam, and roof truss follows strict civil engineering standards.',
  },
  {
    icon: 'bi-calendar2-check',
    title: 'Reliable Timelines',
    text: 'Clear construction schedules, transparent progress updates, and disciplined on-site supervision.',
  },
  {
    icon: 'bi-cash-stack',
    title: 'Honest Costing',
    text: 'Detailed bills of quantities and zero hidden surprises from groundbreaking to handover.',
  },
  {
    icon: 'bi-award',
    title: 'Craftsmanship & Finish',
    text: 'Modern architectural finishing, stone cladding, plumbing, and electrical installations built to last.',
  },
];

const About = () => {
  return (
    <>
      <PageHero
        title="About Us"
        breadcrumb="About"
        subtitle="Building durable residential, commercial, and industrial structures across Uganda with engineering precision."
      />

      <section className="ts-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="ts-eyebrow">Who We Are</span>
              <h2 className="ts-section-heading">
                Engineering Structures That Stand the <span className="text-primary">Test of Time</span>
              </h2>
              <p className="mb-3">
                {COMPANY_INFO.name} is a Ugandan civil engineering and building construction firm
                headquartered in {COMPANY_INFO.location}. We partner with homeowners, developers,
                and institutions to turn architectural visions into safe, high-value properties.
              </p>
              <p className="text-muted mb-4">
                Whether you are starting from bare land with architectural plans or renovating an
                existing building, our engineers oversee every technical detail—structural work,
                plumbing, electrical systems, roofing, pools, and compound landscaping.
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

              <Link to="/contact" className="btn-ts-primary">
                <span>Schedule a Site Consultation</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="col-lg-6">
              <img
                src="/img/IMG-20240623-WA0246.jpg"
                alt="Triple S civil engineer supervising structural steelwork on site"
                className="img-fluid w-100 rounded-3"
                style={{ height: '400px', objectFit: 'cover', objectPosition: 'center 20%', boxShadow: 'var(--ts-shadow-lg)' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ts-section ts-section-surface">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '620px' }}>
            <span className="ts-eyebrow">Why Choose Us</span>
            <h2 className="ts-section-heading">
              Our Core <span className="text-primary">Engineering</span> Values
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
