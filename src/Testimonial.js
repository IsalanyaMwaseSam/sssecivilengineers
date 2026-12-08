import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import TestimonialSection from './components/common/TestimonialSection';

const Testimonial = () => {
  return (
    <>
      <PageHero
        title="Client Reviews"
        breadcrumb="Reviews"
        subtitle="Hear directly from homeowners and partners who trusted Triple S with their construction projects."
      />

      <TestimonialSection />

      <section className="ts-section">
        <div className="container">
          <div
            className="p-4 p-md-5 rounded-3 text-center text-white"
            style={{
              background: 'linear-gradient(135deg, var(--ts-ink) 0%, var(--ts-navy-soft) 100%)',
            }}
          >
            <h3 className="text-white mb-2">Ready to Build With Confidence?</h3>
            <p className="mb-4 mx-auto" style={{ color: '#cbd5e1', maxWidth: '540px' }}>
              Get in touch with our engineers today for a site visit, architectural plan, or project
              cost estimate.
            </p>
            <Link to="/contact" className="btn-ts-primary">
              <span>Request a Free Consultation</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonial;
