import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHero from './components/common/PageHero';
import LightboxModal from './components/common/LightboxModal';
import { API_BASE, parseJsonSafe } from './config';
import { resolveImageUrl } from './context/SiteContext';

const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [previewItem, setPreviewItem] = useState(null);

  useEffect(() => {
    const fetchGalleryItems = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/gallery`);
        if (response.ok) {
          const data = await parseJsonSafe(response);
          setGalleryItems(Array.isArray(data) ? data : []);
        } else {
          setErrorMsg('Failed to fetch gallery items from the server.');
        }
      } catch (error) {
        setErrorMsg('Unable to reach the gallery server right now. Please refresh in a moment.');
        console.error('Error fetching gallery items:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryItems();
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(galleryItems.map((item) => item.category || 'Construction'));
    return ['All', ...Array.from(unique)];
  }, [galleryItems]);

  const filteredItems =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => (item.category || 'Construction') === selectedCategory);

  return (
    <>
      <PageHero
        title="Photo Gallery"
        breadcrumb="Gallery"
        subtitle="Grouped site albums and real progress photos uploaded directly from our construction sites."
      />

      <section className="ts-section ts-section-surface">
        <div className="container">
          {errorMsg && (
            <div className="alert alert-warning text-center mb-4" role="alert">
              {errorMsg}
            </div>
          )}

          {!loading && galleryItems.length > 0 && categories.length > 2 && (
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
          )}

          {loading ? (
            <div className="row g-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="col-md-6 col-lg-4">
                  <div className="ts-gallery-card p-3">
                    <div
                      className="rounded-3 mb-3"
                      style={{ height: '220px', background: '#e2e8f0' }}
                    />
                    <div
                      className="rounded mb-2"
                      style={{ height: '18px', width: '60%', background: '#e2e8f0' }}
                    />
                    <div
                      className="rounded"
                      style={{ height: '14px', width: '85%', background: '#edf2f7' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center bg-white rounded-3 border p-5 mx-auto" style={{ maxWidth: '560px' }}>
              <div className="fs-1 text-primary mb-2">
                <i className="bi bi-images"></i>
              </div>
              <h5 className="mb-2">No Uploaded Gallery Albums Yet</h5>
              <p className="small text-muted mb-4">
                New project site albums uploaded through the Admin Gallery will appear here
                automatically. In the meantime, explore our featured portfolio projects.
              </p>
              <Link to="/project" className="btn-ts-primary">
                <span>View Featured Projects</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          ) : (
            <div className="row g-4">
              {filteredItems.map((item) => {
                const rawList =
                  Array.isArray(item.images) && item.images.length > 0
                    ? item.images
                    : [item.imageUrl];
                const resolvedList = rawList.filter(Boolean).map((u) => resolveImageUrl(u));
                const coverUrl = resolvedList[0];
                return (
                  <div key={item.id} className="col-md-6 col-lg-4">
                    <div className="ts-gallery-card">
                      <div
                        className="ts-gallery-thumb"
                        onClick={() =>
                          setPreviewItem({
                            src: coverUrl,
                            images: resolvedList,
                            startIndex: 0,
                            title: item.title,
                            category: item.category || 'Construction',
                            subtitle: item.description,
                          })
                        }
                      >
                        <img src={coverUrl} alt={item.title} />
                        <span className="ts-cat-tag">{item.category || 'Construction'}</span>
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
                        <h5 className="mb-1">{item.title}</h5>
                        {item.description && (
                          <p className="small text-muted mb-0">{item.description}</p>
                        )}
                        {resolvedList.length > 1 && (
                          <div className="d-flex gap-1 mt-3 pt-2 border-top overflow-auto">
                            {resolvedList.slice(0, 5).map((thumb, tIdx) => (
                              <button
                                key={`${thumb}-${tIdx}`}
                                type="button"
                                className="p-0 border-0 bg-transparent flex-shrink-0"
                                aria-label={`View item ${tIdx + 1} of ${item.title}`}
                                onClick={() =>
                                  setPreviewItem({
                                    src: thumb,
                                    images: resolvedList,
                                    startIndex: tIdx,
                                    title: item.title,
                                    category: item.category || 'Construction',
                                    subtitle: item.description,
                                  })
                                }
                              >
                                <img
                                  src={thumb}
                                  alt=""
                                  className="rounded border"
                                  style={{
                                    width: '44px',
                                    height: '34px',
                                    objectFit: 'cover',
                                    display: 'block',
                                  }}
                                />
                              </button>
                            ))}
                            {resolvedList.length > 5 && (
                              <button
                                type="button"
                                className="btn btn-sm btn-light border px-2 py-0 small fw-semibold flex-shrink-0"
                                onClick={() =>
                                  setPreviewItem({
                                    src: resolvedList[5],
                                    images: resolvedList,
                                    startIndex: 5,
                                    title: item.title,
                                    category: item.category || 'Construction',
                                    subtitle: item.description,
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
          )}
        </div>
      </section>

      <LightboxModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
};

export default Gallery;
