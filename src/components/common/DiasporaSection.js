import React from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

const PILLARS = [
  {
    icon: 'bi-camera-video-fill',
    title: 'Weekly Photos & Videos in Your Portal',
    text: 'Log in from the UK, USA, UAE, or anywhere and watch real progress videos and site photos posted directly by your engineer.',
  },
  {
    icon: 'bi-receipt-cutoff',
    title: 'Stage-by-Stage Payments & Receipts',
    text: 'Pay per completed stage (foundation, walling, roofing, finishing) with clear material lists and accountability.',
  },
  {
    icon: 'bi-calendar-event-fill',
    title: 'Scheduled Video Walkthroughs',
    text: 'Book a live WhatsApp video call directly from your Client Portal so we walk around your plot while you watch.',
  },
  {
    icon: 'bi-shield-check',
    title: 'No Relatives-Middleman Stress',
    text: 'Deal directly with a registered Ugandan civil engineering company that protects your money and timeline.',
  },
];

const DiasporaSection = () => {
  const { whatsappUrl } = useSite();

  return (
    <section className="ts-section ts-section-dark ts-blueprint-bg">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-5">
            <span className="ts-eyebrow">
              <i className="bi bi-globe-africa"></i>
              Building Back Home?
            </span>
            <h2 className="ts-section-heading text-white">
              Build Safely in Uganda From <span className="text-primary">Anywhere in the World</span>
            </h2>
            <p className="small mb-4" style={{ color: '#cbd5e1' }}>
              Many Ugandans living abroad worry about sending money home and seeing slow or poor
              work. With Triple S, you get your own private <strong>Client Portal</strong> to
              follow every brick, video update, meeting, and stage online.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/portal" className="btn-ts-primary">
                <i className="bi bi-person-badge"></i>
                <span>Open Client Portal</span>
              </Link>
              <a
                href={`${whatsappUrl}?text=${encodeURIComponent(
                  'Hello Triple S! I am living abroad and would like to discuss building a project in Uganda.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ts-whatsapp"
              >
                <i className="fab fa-whatsapp"></i>
                <span>Diaspora WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="row g-3">
              {PILLARS.map((item) => (
                <div key={item.title} className="col-sm-6">
                  <div
                    className="p-3 p-md-4 rounded-3 h-100"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-3 text-primary mb-2"
                      style={{
                        width: '40px',
                        height: '40px',
                        background: 'rgba(217, 119, 6, 0.16)',
                      }}
                    >
                      <i className={`bi ${item.icon}`}></i>
                    </div>
                    <h6 className="text-white mb-1">{item.title}</h6>
                    <p className="small mb-0" style={{ color: '#cbd5e1', fontSize: '0.82rem' }}>
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiasporaSection;
