import React from 'react';
import PageHero from './components/common/PageHero';
import InquiryForm from './components/common/InquiryForm';
import { COMPANY_INFO } from './data/siteData';

const Contact = () => {
  return (
    <>
      <PageHero
        title="Contact & Free Quote"
        breadcrumb="Contact"
        subtitle="Reach out to discuss your building plans, renovation, or site inspection anywhere in Uganda."
      />

      <section className="ts-section ts-section-surface">
        <div className="container">
          {/* Contact Info Cards */}
          <div className="row g-3 g-md-4 mb-5">
            <div className="col-md-4">
              <div className="ts-card p-4 d-flex align-items-start gap-3">
                <div
                  className="rounded-3 d-inline-flex align-items-center justify-content-center text-primary fs-4 flex-shrink-0"
                  style={{ width: '48px', height: '48px', background: 'var(--ts-amber-soft)' }}
                >
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div>
                  <h6 className="mb-1">Office Location</h6>
                  <p className="small text-muted mb-0">{COMPANY_INFO.location}</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="ts-card p-4 d-flex align-items-start gap-3">
                <div
                  className="rounded-3 d-inline-flex align-items-center justify-content-center text-primary fs-4 flex-shrink-0"
                  style={{ width: '48px', height: '48px', background: 'var(--ts-amber-soft)' }}
                >
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div>
                  <h6 className="mb-1">Call or WhatsApp</h6>
                  <div className="small">
                    <a href={COMPANY_INFO.phoneHref} className="fw-semibold text-dark d-block">
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-success fw-semibold"
                    >
                      <i className="fab fa-whatsapp me-1"></i>
                      WhatsApp {COMPANY_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="ts-card p-4 d-flex align-items-start gap-3">
                <div
                  className="rounded-3 d-inline-flex align-items-center justify-content-center text-primary fs-4 flex-shrink-0"
                  style={{ width: '48px', height: '48px', background: 'var(--ts-amber-soft)' }}
                >
                  <i className="bi bi-clock-fill"></i>
                </div>
                <div>
                  <h6 className="mb-1">Working Hours</h6>
                  <p className="small text-muted mb-0">{COMPANY_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map + Inquiry Form */}
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="h-100 rounded-3 overflow-hidden border bg-white" style={{ minHeight: '420px', boxShadow: 'var(--ts-shadow-sm)' }}>
                <iframe
                  className="w-100 h-100"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.756195748281!2d32.57143467493779!3d0.324268699664654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb7e5e347895%3A0x67310f769019d3f1!2sTriple%20S%20Expendable%20Civil%20Engineers!5e0!3m2!1sen!2sug!4v1719227607755!5m2!1sen!2sug"
                  style={{ minHeight: '420px', border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Triple S Expendable Civil Engineers Location on Google Maps"
                ></iframe>
              </div>
            </div>

            <div className="col-lg-6">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
