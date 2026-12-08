import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import InquiryForm from './components/common/InquiryForm';
import ProjectEstimator from './components/common/ProjectEstimator';
import TestimonialSection from './components/common/TestimonialSection';
import { SERVICES } from './data/siteData';

const Service = () => {
  return (
    <>
      <PageHero
        title="Our Services"
        breadcrumb="Services"
        subtitle="Full-lifecycle civil engineering, architectural design, construction, and renovation solutions."
      />

      <section className="ts-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
            <span className="ts-eyebrow">Engineering Capabilities</span>
            <h2 className="ts-section-heading">
              We Deliver <span className="text-primary">End-to-End</span> Construction Solutions
            </h2>
            <p className="ts-section-sub mx-auto mb-0">
              Every discipline managed under one roof by licensed engineers and experienced site
              specialists.
            </p>
          </div>

          <div className="row g-4">
            {SERVICES.map((service) => (
              <div key={service.id} className="col-md-6 col-lg-4">
                <div className="ts-card d-flex flex-column">
                  <div className="ts-service-img-wrap">
                    <img src={service.image} alt={service.title} />
                    <span className="ts-service-badge">
                      <i className={`fa ${service.icon}`}></i>
                    </span>
                  </div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h5 className="mb-2">{service.title}</h5>
                    <p className="small text-muted mb-3">{service.summary}</p>
                    <ul className="list-unstyled small mb-4 flex-grow-1 d-flex flex-column gap-1">
                      {service.highlights.map((h) => (
                        <li key={h} className="d-flex align-items-center gap-2">
                          <i className="bi bi-check2-circle text-primary"></i>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact" className="btn-ts-dark py-2 px-3 small w-100">
                      <span>Request Quote</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectEstimator />

      <section className="ts-section ts-section-dark ts-blueprint-bg">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-5">
              <span className="ts-eyebrow">Get Started</span>
              <h2 className="ts-section-heading text-white">
                Need a Custom <span className="text-primary">Engineering Quote?</span>
              </h2>
              <p className="mb-0" style={{ color: '#cbd5e1' }}>
                Send us your scope of work or site details and our team will prepare a tailored
                proposal promptly.
              </p>
            </div>
            <div className="col-lg-7">
              <InquiryForm defaultSubject="Service Quote Request" compact />
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection />
    </>
  );
};

export default Service;
