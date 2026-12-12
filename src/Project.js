import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import LightboxModal from './components/common/LightboxModal';
import { useSite, resolveImageUrl } from './context/SiteContext';

const Project = () => {
  const { projects } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewItem, setPreviewItem] = useState(null);

  const categories = useMemo(() => {
    const cats = new Set(projects.map((p) => p.category || 'Construction'));
    return ['All', ...Array.from(cats)];
  }, [projects]);

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => (p.category || 'Construction') === selectedCategory);

  return (
    <>
      <PageHero
        title="Our Work"
        breadcrumb="Projects"
        subtitle="Real houses, rentals, renovations, and finishing completed by our team across Uganda."
      />

      <section className="ts-section ts-section-surface">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            {categories.map((cat) => (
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

          <div className="row g-4">
            {visibleProjects.map((project) => {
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
                    <div className="p-3 p-md-4 d-flex flex-column flex-grow-1">
                      <h5 className="mb-1">{project.title}</h5>
                      {project.location && (
                        <div className="small text-primary fw-semibold mb-2">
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

          <div className="text-center mt-5 d-flex flex-wrap justify-content-center gap-3">
            <Link to="/gallery" className="btn-ts-primary">
              <span>View Site Photo Gallery</span>
              <i className="bi bi-images"></i>
            </Link>
            <Link to="/contact" className="btn-ts-dark">
              <span>Book a Free Consultation</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <LightboxModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
};

export default Project;
