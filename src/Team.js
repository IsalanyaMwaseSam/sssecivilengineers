import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import { TEAM_MEMBERS } from './data/siteData';

const Team = () => {
  return (
    <>
      <PageHero
        title="Our Team"
        breadcrumb="Team"
        subtitle="Experienced civil engineers, consultants, and specialists committed to excellence on every site."
      />

      <section className="ts-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
            <span className="ts-eyebrow">Meet The Experts</span>
            <h2 className="ts-section-heading">
              Dedicated <span className="text-primary">Engineering</span> Professionals
            </h2>
            <p className="ts-section-sub mx-auto mb-0">
              Our leadership combines field construction mastery with modern engineering consultancy.
            </p>
          </div>

          <div className="row g-4">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="col-sm-6 col-lg-3">
                <div className="ts-card d-flex flex-column">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="ts-team-img"
                    style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
                  />
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h5 className="mb-1">{member.name}</h5>
                    <div className="small text-primary fw-semibold mb-2">{member.role}</div>
                    <p className="small text-muted mb-3 flex-grow-1">{member.bio}</p>
                    {member.whatsapp ? (
                      <a
                        href={member.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ts-whatsapp py-2 px-3 small w-100"
                      >
                        <i className="fab fa-whatsapp"></i>
                        <span>Message on WhatsApp</span>
                      </a>
                    ) : (
                      <Link to="/contact" className="btn-ts-dark py-2 px-3 small w-100">
                        <i className="bi bi-envelope"></i>
                        <span>Contact Team</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;
