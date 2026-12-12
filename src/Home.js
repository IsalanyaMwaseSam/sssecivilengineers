import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Carousel from './components/layout/Carousel';
import InquiryForm from './components/common/InquiryForm';
import LightboxModal from './components/common/LightboxModal';
import TestimonialSection from './components/common/TestimonialSection';
import ProcessTimeline from './components/common/ProcessTimeline';
import ProjectEstimator from './components/common/ProjectEstimator';
import HousePlansSection from './components/common/HousePlansSection';
import BeforeAfterSlider from './components/common/BeforeAfterSlider';
import DiasporaSection from './components/common/DiasporaSection';
import FaqSection from './components/common/FaqSection';
import { SERVICES } from './data/siteData';
import { useSite, resolveImageUrl } from './context/SiteContext';

const Home = () => {
  const { settings, projects, teamMembers, whatsappUrl } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewItem, setPreviewItem] = useState(null);

  const projectCategories = useMemo(() => {
    const cats = new Set(projects.map((p) => p.category || 'Construction'));
    return ['All', ...Array.from(cats)];
  }, [projects]);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => (p.category || 'Construction') === selectedCategory);

  return (
    <>
      <Carousel />

      {/* About Highlight */}
      <section className="ts-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="ts-eyebrow">About Us</span>
              <h2 className="ts-section-heading">{settings.aboutHeading}</h2>
              <p className="mb-3">{settings.aboutBody}</p>

              <div className="row g-2 my-3">
                {[
                  'Clear budgets before we start',
                  'Qualified Ugandan civil engineers',
                  'Honest material buying',
                  'Regular WhatsApp photo updates',
                  'Neat plumbing, wiring & finishes',
                  'Homes, rentals & offices',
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
                  href={whatsappUrl}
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
                  style={{
                    height: '360px',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                    boxShadow: 'var(--ts-shadow-lg)',
                  }}
                />
                <div
                  className="position-absolute bottom-0 start-0 m-3 p-3 rounded-3 text-white"
                  style={{
                    background: 'rgba(11, 18, 33, 0.9)',
                    backdropFilter: 'blur(8px)',
                    maxWidth: '270px',
                  }}
                >
                  <div
                    className="fw-bold text-primary text-uppercase"
                    style={{ fontSize: '0.68rem', letterSpacing: '0.08em' }}
                  >
                    Our Promise
                  </div>
                  <div className="small">“{settings.tagline}”</div>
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
              <span className="ts-eyebrow">Our Services</span>
              <h2 className="ts-section-heading mb-0">
                What We Can <span className="text-primary">Build For You</span>
              </h2>
            </div>
            <Link to="/service" className="btn-ts-dark">
              <span>See All Services</span>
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
                      <span>Ask for a Quote</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <ProcessTimeline />

      {/* Build Planner */}
      <ProjectEstimator />

      {/* Before & After Interactive Slider */}
      <BeforeAfterSlider />

      {/* Ready-to-Build Ugandan House Plans */}
      <HousePlansSection />

      {/* Live Portfolio Projects */}
      <section className="ts-section">
        <div className="container">
          <div className="text-center mx-auto mb-4" style={{ maxWidth: '580px' }}>
            <span className="ts-eyebrow">Our Recent Work</span>
            <h2 className="ts-section-heading">
              Projects We Have <span className="text-primary">Completed</span>
            </h2>
            <p className="ts-section-sub mx-auto mb-0">
              Real houses, rentals, renovations, and finishing done for clients across Uganda.
            </p>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            {projectCategories.map((cat) => (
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
            {filteredProjects.map((project) => {
              const rawList =
                Array.isArray(project.images) && project.images.length > 0
                  ? project.images
                  : [project.image];
              const resolvedList = rawList.map((u) => resolveImageUrl(u));
              const imgUrl = resolvedList[0];
              return (
                <div key={project.id} className="col-md-6 col-lg-4">
                  <div className="ts-gallery-card">
                    <div
                      className="ts-gallery-thumb"
                      onClick={() =>
                        setPreviewItem({
                          src: imgUrl,
                          images: resolvedList,
                          startIndex: 0,
                          title: project.title,
                          category: project.category,
                          subtitle: `${project.location}${project.description ? ` — ${project.description}` : ''}`,
                        })
                      }
                    >
                      <img src={imgUrl} alt={project.title} />
                      <span className="ts-cat-tag">{project.category}</span>
                      {resolvedList.length > 1 && (
                        <span className="ts-photo-count-tag">
                          <i className="bi bi-images"></i>
                          <span>{resolvedList.length} Photos</span>
                        </span>
                      )}
                      <div className="ts-gallery-zoom">
                        <i className="bi bi-zoom-in"></i>
                      </div>
                    </div>
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h6 className="mb-1">{project.title}</h6>
                      {project.location && (
                        <div className="small text-primary fw-semibold mb-2" style={{ fontSize: '0.78rem' }}>
                          <i className="bi bi-geo-alt-fill me-1"></i>
                          {project.location}
                        </div>
                      )}
                      <p className="small text-muted mb-0">{project.description}</p>
                      {resolvedList.length > 1 && (
                        <div className="d-flex gap-1 mt-3 pt-2 border-top overflow-auto">
                          {resolvedList.slice(0, 5).map((thumb, tIdx) => (
                            <button
                              key={`${thumb}-${tIdx}`}
                              type="button"
                              className="p-0 border-0 bg-transparent flex-shrink-0"
                              aria-label={`View photo ${tIdx + 1} of ${project.title}`}
                              onClick={() =>
                                setPreviewItem({
                                  src: thumb,
                                  images: resolvedList,
                                  startIndex: tIdx,
                                  title: project.title,
                                  category: project.category,
                                  subtitle: `${project.location}${project.description ? ` — ${project.description}` : ''}`,
                                })
                              }
                            >
                              <img
                                src={thumb}
                                alt=""
                                className="rounded border"
                                style={{ width: '44px', height: '34px', objectFit: 'cover', display: 'block' }}
                              />
                            </button>
                          ))}
                          {resolvedList.length > 5 && (
                            <button
                              type="button"
                              className="btn btn-sm btn-light border px-2 py-0 small fw-semibold flex-shrink-0"
                              style={{ fontSize: '0.72rem', height: '34px' }}
                              onClick={() =>
                                setPreviewItem({
                                  src: imgUrl,
                                  images: resolvedList,
                                  startIndex: 5,
                                  title: project.title,
                                  category: project.category,
                                  subtitle: `${project.location}${project.description ? ` — ${project.description}` : ''}`,
                                })
                              }
                            >
                              +{resolvedList.length - 5}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-4">
            <Link to="/gallery" className="btn-ts-primary">
              <span>See More Site Photos</span>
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
              <span className="ts-eyebrow">Our Engineers</span>
              <h2 className="ts-section-heading text-white mb-0">
                Meet the <span className="text-primary">Team</span> Behind Every Build
              </h2>
            </div>
            <Link to="/team" className="btn-ts-outline-light">
              <span>Full Team</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="row g-3 g-md-4">
            {teamMembers.map((member) => (
              <div key={member.id || member.name} className="col-sm-6 col-lg-3">
                <div
                  className="rounded-3 overflow-hidden h-100 d-flex flex-column"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <img
                    src={resolveImageUrl(member.image)}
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
                        <span>Chat on WhatsApp</span>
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

      {/* Building From Abroad / Client Portal Highlight */}
      <DiasporaSection />

      {/* Common Questions */}
      <FaqSection />

      {/* Direct Consultation Section */}
      <section className="ts-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-5">
              <span className="ts-eyebrow">Free Consultation</span>
              <h2 className="ts-section-heading">
                Have a Plot or Building Idea? <span className="text-primary">Let’s Talk.</span>
              </h2>
              <p className="text-muted small mb-4">
                Whether you want to build a new home, put up rentals, or renovate an older house,
                our engineers will advise you honestly on the plan, materials, and total cost.
              </p>
              <div className="d-flex flex-column gap-2 small">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-telephone-fill text-primary"></i>
                  <a href={settings.phoneHref} className="fw-semibold text-dark">
                    {settings.phoneDisplay}
                  </a>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-geo-alt-fill text-primary"></i>
                  <span>{settings.location}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-clock-fill text-primary"></i>
                  <span>{settings.hours}</span>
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
