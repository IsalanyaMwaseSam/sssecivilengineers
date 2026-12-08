import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Site Visit & Concept',
    text: 'We inspect your plot, review soil/slope conditions, and align on your architectural vision and budget.',
  },
  {
    num: '02',
    title: 'Drawings & Clear BOQ',
    text: 'Detailed architectural blueprints, structural calculations, and an itemized Bill of Quantities with zero hidden costs.',
  },
  {
    num: '03',
    title: 'Supervised Build',
    text: 'Dedicated site engineers manage materials, structural reinforcement, plumbing, electrical, and weekly updates.',
  },
  {
    num: '04',
    title: 'Inspection & Handover',
    text: 'Final quality walkthrough across every finish, drainage test, and key handover built to last decades.',
  },
];

const ProcessTimeline = () => {
  return (
    <section className="ts-section">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '580px' }}>
          <span className="ts-eyebrow">How We Build</span>
          <h2 className="ts-section-heading">
            From Bare Plot to <span className="text-primary">Turnkey Handover</span>
          </h2>
          <p className="ts-section-sub mx-auto mb-0">
            A disciplined four-stage engineering workflow that keeps your build safe, transparent,
            and on schedule.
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
