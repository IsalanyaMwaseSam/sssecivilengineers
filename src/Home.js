import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Carousel from './components/layout/Carousel';
import InquiryForm from './components/common/InquiryForm';
import LightboxModal from './components/common/LightboxModal';
import TestimonialSection from './components/common/TestimonialSection';
import ProcessTimeline from './components/common/ProcessTimeline';
import ProjectEstimator from './components/common/ProjectEstimator';
import { SERVICES, PROJECTS, TEAM_MEMBERS, COMPANY_INFO } from './data/siteData';

const PROJECT_CATEGORIES = ['All', 'Construction', 'Renovation', 'Design & Finishing'];

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewItem, setPreviewItem] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Carousel />

      {/* About Highlight */}
      <section className="ts-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="ts-eyebrow">About Triple S</span>
              <h2 className="ts-section-heading">
                Engineering Precision Paired With <span className="text-primary">Modern Craftsmanship</span>
              </h2>
              <p className="mb-3">
                At {COMPANY_INFO.name}, we combine structural engineering discipline with modern
                architectural finishes. From site layout and reinforced concrete to turnkey interior
                finishing, every phase is supervised for safety, durability, and budget clarity.
              </p>

              <div className="row g-2 my-3">
                {[
                  'Strategic Project Planning',
                  'Qualified Civil Engineers',
                  'Transparent BOQ & Materials',
                  'On-Schedule Site Delivery',
                  'Modern Finishing & Detail',
                  'Residential & Commercial Builds',
                ].map((point) => (
                  <div key={point} className="col-sm-6">
                    <div className="d-flex align-items-center gap-2 fw-semibold small">
                      <i className="bi bi-check-circle-fill text-primary"></i>
                      <span>{point}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <Link to="/about" className="btn-ts-dark">
                  <span>More About Us</span>
                  <i className="bi bi-arrow-right"></i>
                </Link>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ts-whatsapp"
                >
                  <i className="fab fa-whatsapp"></i>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="position-relative">
                <img
                  src="/img/IMG-20240623-WA0246.jpg"
                  alt="Triple S civil engineer supervising structural steelwork on site"
                  className="img-fluid w-100 rounded-3"
                  style={{ height: '360px', objectFit: 'cover', objectPosition: 'center 20%', boxShadow: 'var(--ts-shadow-lg)' }}
                />
                <div
                  className="position-absolute bottom-0 start-0 m-3 p-3 rounded-3 text-white"
                  style={{
                    background: 'rgba(11, 18, 33, 0.9)',
                    backdropFilter: 'blur(8px)',
                    maxWidth: '260px',
                  }}
                >
                  <div className="fw-bold text-primary text-uppercase" style={{ fontSize: '0.68rem', letterSpacing: '0.08em' }}>
                    Our Promise
                  </div>
                  <div className="small">“{COMPANY_INFO.tagline}”</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="ts-section ts-section-surface">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
            <div>
              <span className="ts-eyebrow">What We Do</span>
              <h2 className="ts-section-heading mb-0">
                Comprehensive <span className="text-primary">Construction</span> Services
              </h2>
            </div>
            <Link to="/service" className="btn-ts-dark">
              <span>All Services</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="row g-3 g-md-4">
            {SERVICES.map((service, idx) => (
              <div key={service.id} className="col-md-6 col-lg-4">
                <div className="ts-card d-flex flex-column">
                  <div className="ts-service-img-wrap">
                    <img src={service.image} alt={service.title} />
                    <span className="ts-service-num">0{idx + 1}</span>
                    <span className="ts-service-badge">
                      <i className={`fa ${service.icon}`}></i>
                    </span>
                  </div>
                  <div className="p-3 p-md-4 d-flex flex-column flex-grow-1">
                    <h5 className="mb-2">{service.title}</h5>
                    <p className="small text-muted mb-3 flex-grow-1">{service.summary}</p>
                    <Link
                      to="/contact"
                      className="fw-semibold small text-primary d-inline-flex align-items-center gap-1"
                    >
                      <span>Request Quote</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Engineering Process */}
      <ProcessTimeline />

      {/* Interactive Scope & Timeline Planner */}
      <ProjectEstimator />

      {/* Portfolio Projects */}
      <section className="ts-section">
        <div className="container">
          <div className="text-center mx-auto mb-4" style={{ maxWidth: '580px' }}>
            <span className="ts-eyebrow">Our Portfolio</span>
            <h2 className="ts-section-heading">
              Featured <span className="text-primary">Engineering</span> Projects
            </h2>
            <p className="ts-section-sub mx-auto mb-0">
              Explore residential villas, commercial upgrades, and architectural finishing delivered
              across Uganda.
            </p>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ts-filter-pill${selectedCategory === cat ? ' active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="row g-3 g-md-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-md-6 col-lg-4">
                <div className="ts-gallery-card">
                  <div
                    className="ts-gallery-thumb"
                    onClick={() =>
                      setPreviewItem({
                        src: project.image,
                        title: project.title,
                        category: project.category,
                        subtitle: `${project.location} — ${project.description}`,
                      })
                    }
                  >
                    <img src={project.image} alt={project.title} />
                    <span className="ts-cat-tag">{project.category}</span>
                    <div className="ts-gallery-zoom">
                      <i className="bi bi-zoom-in"></i>
                    </div>
                  </div>
                  <div className="p-3 d-flex flex-column flex-grow-1">
                    <h6 className="mb-1">{project.title}</h6>
                    <div className="small text-primary fw-semibold mb-2" style={{ fontSize: '0.78rem' }}>
                      <i className="bi bi-geo-alt-fill me-1"></i>
                      {project.location}
                    </div>
                    <p className="small text-muted mb-0">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/gallery" className="btn-ts-primary">
              <span>View Live Photo Gallery</span>
              <i className="bi bi-images"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="ts-section ts-section-dark ts-blueprint-bg">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
            <div>
              <span className="ts-eyebrow">Our Leadership</span>
              <h2 className="ts-section-heading text-white mb-0">
                Meet Our <span className="text-primary">Engineering</span> Team
              </h2>
            </div>
            <Link to="/team" className="btn-ts-outline-light">
              <span>Full Team</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="row g-3 g-md-4">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="col-sm-6 col-lg-3">
                <div
                  className="rounded-3 overflow-hidden h-100 d-flex flex-column"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="ts-team-img"
                    style={member.imagePosition ? { objectPosition: member.imagePosition } : undefined}
                  />
                  <div className="p-3 d-flex flex-column flex-grow-1">
                    <h6 className="text-white mb-1">{member.name}</h6>
                    <span className="small text-primary fw-semibold mb-2" style={{ fontSize: '0.78rem' }}>
                      {member.role}
                    </span>
                    <p className="small mb-3 flex-grow-1" style={{ color: '#cbd5e1', fontSize: '0.82rem' }}>
                      {member.bio}
                    </p>
                    {member.whatsapp && (
                      <a
                        href={member.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="small fw-semibold text-success d-inline-flex align-items-center gap-1"
                      >
                        <i className="fab fa-whatsapp"></i>
                        <span>Connect on WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSection />

      {/* Direct Quote / Inquiry CTA */}
      <section className="ts-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-5">
              <span className="ts-eyebrow">Start Your Build</span>
              <h2 className="ts-section-heading">
                Ready to Discuss Your <span className="text-primary">Next Project?</span>
              </h2>
              <p className="text-muted small mb-4">
                Share your plot location, drawings, or renovation goals and our engineers will
                prepare a clear estimate and construction roadmap.
              </p>
              <div className="d-flex flex-column gap-2 small">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-telephone-fill text-primary"></i>
                  <a href={COMPANY_INFO.phoneHref} className="fw-semibold text-dark">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-geo-alt-fill text-primary"></i>
                  <span>{COMPANY_INFO.location}</span>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <InquiryForm compact />
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
};

export default Home;
