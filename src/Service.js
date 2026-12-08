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
        subtitle="Everything you need to plan, build, wire, plumb, and finish your home or commercial property."
      />

      <section className="ts-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
            <span className="ts-eyebrow">What We Do</span>
            <h2 className="ts-section-heading">
              All Your Building Work <span className="text-primary">Under One Team</span>
            </h2>
            <p className="ts-section-sub mx-auto mb-0">
              No need to chase separate fundis. Our engineers and skilled workers handle each stage
              cleanly and safely.
            </p>
          </div>

          <div className="row g-4">
            {SERVICES.map((service, idx) => (
              <div key={service.id} className="col-md-6 col-lg-4">
                <div className="ts-card d-flex flex-column">
                  <div className="ts-service-img-wrap">
                    <img src={service.image} alt={service.title} />
                    <span className="ts-service-num">0{idx + 1}</span>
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
                      <span>Ask for a Quote</span>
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
              <span className="ts-eyebrow">Free Advice</span>
              <h2 className="ts-section-heading text-white">
                Not Sure Where to <span className="text-primary">Start?</span>
              </h2>
              <p className="mb-0" style={{ color: '#cbd5e1' }}>
                Send us your plot size, location, or renovation idea. Our engineer will explain
                what it takes and prepare a free cost guide.
              </p>
            </div>
            <div className="col-lg-7">
              <InquiryForm compact />
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection />
    </>
  );
};

export default Service;
