import React, { useState } from 'react';

const FAQS = [
  {
    q: 'Can you build a nice 3-bedroom house on a 50 × 100 ft plot?',
    a: 'Yes! Most of our family homes around Kampala, Wakiso, Gayaza, and Entebbe are built on 50 × 100 ft plots — with space left for compound parking, a gate, and drainage.',
  },
  {
    q: 'Do I have to buy building materials myself, or can Triple S supply them?',
    a: 'You choose what makes you comfortable. We can handle both labour and materials with full receipts, OR we can give you the exact material quantities per stage so you pay suppliers directly while our engineers supervise labour and quality.',
  },
  {
    q: 'How do payments work? Do I pay everything at once?',
    a: 'Never all at once. We break your build into clear stages — Foundation, Walling, Roofing, Plumbing & Wiring, and Finishing. You only pay for the stage being worked on after seeing real progress.',
  },
  {
    q: 'I live abroad (diaspora). How will I know my money is safe?',
    a: 'You get your own private Client Portal account on this website. Every week our site engineer uploads real site photos, progress videos, stage percentages, and schedules WhatsApp video walkthroughs directly from your plot.',
  },
  {
    q: 'Do you help with KCCA, Wakiso, or Municipal Council building plan approvals?',
    a: 'Yes, we draw architectural and structural plans ready for local council submission and guide you through the approval process before breaking ground.',
  },
  {
    q: 'Do you work outside Kampala and Nansana?',
    a: 'Yes. While our office is in Nansana (Wakiso), our engineers build across Kampala, Entebbe, Mukono, Jinja, Mbarara, Masaka, and upcountry districts across Uganda.',
  },
];

const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="ts-section ts-section-surface">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '580px' }}>
          <span className="ts-eyebrow">Common Questions</span>
          <h2 className="ts-section-heading">
            Answers Before You <span className="text-primary">Start Building</span>
          </h2>
          <p className="ts-section-sub mx-auto mb-0">
            Clear, honest answers to the questions homeowners and developers ask us most.
          </p>
        </div>

        <div className="mx-auto d-flex flex-column gap-2" style={{ maxWidth: '780px' }}>
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-3 border overflow-hidden"
                style={{ borderColor: isOpen ? 'var(--ts-amber)' : 'var(--ts-border)' }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-100 text-start border-0 bg-white p-3 p-md-4 d-flex align-items-center justify-content-between gap-3"
                  aria-expanded={isOpen}
                >
                  <span className="fw-semibold" style={{ color: 'var(--ts-ink)', fontSize: '0.94rem' }}>
                    {item.q}
                  </span>
                  <i
                    className={`bi ${isOpen ? 'bi-dash-lg text-primary' : 'bi-plus-lg text-muted'}`}
                  ></i>
                </button>
                {isOpen && (
                  <div className="px-3 px-md-4 pb-3 pb-md-4 pt-0 small text-muted">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
