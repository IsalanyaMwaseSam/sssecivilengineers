import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import LightboxModal from './components/common/LightboxModal';
import { PROJECTS } from './data/siteData';

const CATEGORIES = ['All', 'Construction', 'Renovation', 'Design & Finishing'];

const Project = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewItem, setPreviewItem] = useState(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageHero
        title="Our Projects"
        breadcrumb="Projects"
        subtitle="A curated portfolio of residential builds, industrial renovations, and architectural finishes."
      />

      <section className="ts-section ts-section-surface">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {CATEGORIES.map((cat) => (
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
            {visibleProjects.map((project) => (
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
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h5 className="mb-1">{project.title}</h5>
                    <div className="small text-primary fw-semibold mb-2">
                      <i className="bi bi-geo-alt-fill me-1"></i>
                      {project.location}
                    </div>
                    <p className="small text-muted mb-0">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5 d-flex flex-wrap justify-content-center gap-3">
            <Link to="/gallery" className="btn-ts-primary">
              <span>Explore Live Photo Gallery</span>
              <i className="bi bi-images"></i>
            </Link>
            <Link to="/contact" className="btn-ts-dark">
              <span>Start Your Own Project</span>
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
