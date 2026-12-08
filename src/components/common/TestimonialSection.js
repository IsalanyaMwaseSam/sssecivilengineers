import React from 'react';
import { useSite, resolveImageUrl } from '../../context/SiteContext';

const TestimonialSection = () => {
  const { testimonials } = useSite();

  return (
    <section className="ts-section ts-section-surface">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '580px' }}>
          <span className="ts-eyebrow">Client Reviews</span>
          <h2 className="ts-section-heading">
            What Our <span className="text-primary">Clients</span> Say
          </h2>
          <p className="ts-section-sub mx-auto mb-0">
            Real feedback from homeowners, businesses, and engineers who have worked with us.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {testimonials.map((item, idx) => (
            <div key={item.id || `${item.name}-${idx}`} className="col-lg-6">
              <div className="ts-card p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="text-primary mb-2 fs-4">
                    <i className="bi bi-quote"></i>
                  </div>
                  <p className="mb-4" style={{ fontSize: '0.96rem', color: 'var(--ts-body)' }}>
                    “{item.quote}”
                  </p>
                </div>
                <div className="d-flex align-items-center gap-3 pt-3 border-top">
                  <img
                    src={resolveImageUrl(item.image)}
                    alt={item.name}
                    className="rounded-circle"
                    style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="mb-0">{item.name}</h6>
                    <span className="small text-muted">{item.project}</span>
                  </div>
                  <div className="ms-auto text-warning small" aria-label={`${item.rating || 5} out of 5 stars`}>
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <i key={i} className="bi bi-star-fill"></i>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
