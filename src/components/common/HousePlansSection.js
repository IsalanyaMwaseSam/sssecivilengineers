import React from 'react';
import { Link } from 'react-router-dom';
import { useSite, resolveImageUrl } from '../../context/SiteContext';

const HousePlansSection = () => {
  const { housePlans, whatsappUrl } = useSite();

  return (
    <section className="ts-section ts-section-surface">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
          <div>
            <span className="ts-eyebrow">Ready-to-Build Ideas</span>
            <h2 className="ts-section-heading mb-0">
              Popular Ugandan <span className="text-primary">House Plans</span> & Rough Budgets
            </h2>
          </div>
          <Link to="/contact" className="btn-ts-dark">
            <span>Need a Custom Plan?</span>
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        <div className="row g-3 g-md-4">
          {housePlans.map((plan) => {
            const imgUrl = resolveImageUrl(plan.image);
            const waMsg = encodeURIComponent(
              `Hello Triple S! I am interested in the "${plan.title}" (${plan.plotSize}). Please share more details and a full cost breakdown.`
            );
            return (
              <div key={plan.id} className="col-md-6 col-lg-3">
                <div className="ts-card d-flex flex-column">
                  <div className="ts-service-img-wrap" style={{ height: '165px' }}>
                    <img src={imgUrl} alt={plan.title} />
                    {plan.estimatedTime && (
                      <span className="ts-service-num">{plan.estimatedTime}</span>
                    )}
                  </div>
                  <div className="p-3 d-flex flex-column flex-grow-1">
                    <h6 className="mb-1">{plan.title}</h6>
                    <div className="small text-primary fw-semibold mb-2" style={{ fontSize: '0.76rem' }}>
                      {plan.bedrooms}
                    </div>
                    <p className="small text-muted mb-3 flex-grow-1" style={{ fontSize: '0.82rem' }}>
                      {plan.description}
                    </p>
                    <div className="p-2 rounded bg-light border mb-3" style={{ fontSize: '0.76rem' }}>
                      <div>
                        <i className="bi bi-aspect-ratio text-primary me-1"></i>
                        <strong>Plot:</strong> {plan.plotSize}
                      </div>
                      {plan.estimatedBudget && (
                        <div>
                          <i className="bi bi-cash-coin text-primary me-1"></i>
                          <strong>Guide:</strong> {plan.estimatedBudget}
                        </div>
                      )}
                    </div>
                    <a
                      href={`${whatsappUrl}?text=${waMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ts-whatsapp py-2 px-3 small w-100"
                    >
                      <i className="fab fa-whatsapp"></i>
                      <span>Ask About This Plan</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HousePlansSection;
