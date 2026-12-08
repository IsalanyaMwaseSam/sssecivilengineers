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
              const imgUrl = resolveImageUrl(project.image);
              return (
                <div key={project.id} className="col-md-6 col-lg-4">
                  <div className="ts-gallery-card">
                    <div
                      className="ts-gallery-thumb"
                      onClick={() =>
                        setPreviewItem({
                          src: imgUrl,
                          title: project.title,
                          category: project.category,
                          subtitle: `${project.location}${project.description ? ` — ${project.description}` : ''}`,
                        })
                      }
                    >
                      <img src={imgUrl} alt={project.title} />
                      <span className="ts-cat-tag">{project.category}</span>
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
