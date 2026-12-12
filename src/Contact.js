import React from 'react';
import PageHero from './components/common/PageHero';
import InquiryForm from './components/common/InquiryForm';
import { useSite } from './context/SiteContext';

const CONSULTATION_STEPS = [
  {
    icon: 'bi-chat-dots-fill',
    title: '1. Tell Us Your Plan',
    text: 'Fill in the form or WhatsApp us your plot location, budget idea, or renovation needs.',
  },
  {
    icon: 'bi-geo-alt-fill',
    title: '2. Free Site Visit / Call',
    text: 'Our engineer visits your plot or speaks with you on video call if you are abroad.',
  },
  {
    icon: 'bi-file-earmark-check-fill',
    title: '3. Clear Written Quote',
    text: 'You receive an honest breakdown of materials, timeline, and labour — no hidden fees.',
  },
];

const Contact = () => {
  const { settings, whatsappUrl } = useSite();

  return (
    <>
      <PageHero
        title="Free Consultation & Contact"
        breadcrumb="Consultation"
        subtitle="Talk directly with our civil engineers about your plot, house plan, renovation, or building budget."
      />

      <section className="ts-section ts-section-surface">
        <div className="container">
          {/* How consultation works */}
          <div className="row g-3 mb-4">
            {CONSULTATION_STEPS.map((step) => (
              <div key={step.title} className="col-md-4">
                <div className="ts-card p-3 p-md-4 d-flex align-items-start gap-3">
                  <div
                    className="rounded-3 d-inline-flex align-items-center justify-content-center text-primary fs-5 flex-shrink-0"
                    style={{ width: '44px', height: '44px', background: 'var(--ts-amber-soft)' }}
                  >
                    <i className={`bi ${step.icon}`}></i>
                  </div>
                  <div>
                    <h6 className="mb-1">{step.title}</h6>
                    <p className="small text-muted mb-0">{step.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Contact Info Cards */}
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="bg-white rounded-3 border p-3 d-flex align-items-center gap-3">
                <i className="bi bi-geo-alt-fill text-primary fs-4"></i>
                <div>
                  <div className="small text-muted">Our Office</div>
                  <div className="small fw-semibold">{settings.location}</div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-white rounded-3 border p-3 d-flex align-items-center gap-3">
                <i className="bi bi-telephone-fill text-primary fs-4"></i>
                <div>
                  <div className="small text-muted">Call or WhatsApp</div>
                  <div className="small fw-semibold">
                    <a href={settings.phoneHref} className="text-dark me-2">
                      {settings.phoneDisplay}
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-success"
                    >
                      <i className="fab fa-whatsapp"></i> Chat
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-white rounded-3 border p-3 d-flex align-items-center gap-3">
                <i className="bi bi-clock-fill text-primary fs-4"></i>
                <div>
                  <div className="small text-muted">Working Hours</div>
                  <div className="small fw-semibold">{settings.hours}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Form + Map */}
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-7">
              <InquiryForm />
            </div>

            <div className="col-lg-5">
              <div
                className="h-100 rounded-3 overflow-hidden border bg-white"
                style={{ minHeight: '420px', boxShadow: 'var(--ts-shadow-sm)' }}
              >
                <iframe
                  className="w-100 h-100"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.756195748281!2d32.57143467493779!3d0.324268699664654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb7e5e347895%3A0x67310f769019d3f1!2sTriple%20S%20Expendable%20Civil%20Engineers!5e0!3m2!1sen!2sug!4v1719227607755!5m2!1sen!2sug"
                  style={{ minHeight: '420px', border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Triple S Expendables Civil Engineers Ltd Location on Google Maps"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
