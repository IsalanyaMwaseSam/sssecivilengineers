import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Site Visit & Listening',
    text: 'We visit your plot (or talk on WhatsApp if you are abroad), check the land, and listen to what you want to build.',
  },
  {
    num: '02',
    title: 'House Plan & Clear Budget',
    text: 'We draw your house plan and give you a full list of materials and costs upfront — no hidden surprises.',
  },
  {
    num: '03',
    title: 'Daily Supervised Building',
    text: 'Our engineers stay on site to check cement, steel, walls, plumbing, and wiring, sending you regular photo updates.',
  },
  {
    num: '04',
    title: 'Final Check & Key Handover',
    text: 'We walk through every room, roof, tap, and socket with you before handing over your finished keys.',
  },
];

const ProcessTimeline = () => {
  return (
    <section className="ts-section">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '580px' }}>
          <span className="ts-eyebrow">How We Work</span>
          <h2 className="ts-section-heading">
            Simple, Honest Steps From <span className="text-primary">Plot to Keys</span>
          </h2>
          <p className="ts-section-sub mx-auto mb-0">
            Building should not be stressful. Here is how we guide you cleanly from day one to move-in day.
          </p>
        </div>

        <div className="row g-3 g-md-4">
          {STEPS.map((step) => (
            <div key={step.num} className="col-sm-6 col-lg-3">
              <div className="ts-step-card">
                <div className="ts-step-index">{step.num}</div>
                <h6 className="mb-2">{step.title}</h6>
                <p className="small text-muted mb-0">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
