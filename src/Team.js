import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import { useSite, resolveImageUrl } from './context/SiteContext';

const Team = () => {
  const { teamMembers } = useSite();

  return (
    <>
      <PageHero
        title="Our Team"
        breadcrumb="Team"
        subtitle="Meet the engineers and site supervisors who make sure every build is strong and neat."
      />

      <section className="ts-section">
        <div className="container">
          <div className="text-center mx-auto mb-4" style={{ maxWidth: '580px' }}>
            <span className="ts-eyebrow">Meet The Engineers</span>
            <h2 className="ts-section-heading">
              Experienced People <span className="text-primary">On Your Site</span>
            </h2>
            <p className="ts-section-sub mx-auto mb-0">
              Our team works directly on site with builders and stays in close touch with every client.
            </p>
          </div>

          <div className="row g-4">
            {teamMembers.map((member) => (
              <div key={member.id || member.name} className="col-sm-6 col-lg-3">
                <div className="ts-card d-flex flex-column">
                  <img
                    src={resolveImageUrl(member.image)}
                    alt={member.name}
                    className="ts-team-img"
                    style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
                  />
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h6 className="mb-1">{member.name}</h6>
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
                        <span>Chat on WhatsApp</span>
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
