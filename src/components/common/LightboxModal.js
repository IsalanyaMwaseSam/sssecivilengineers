import React, { useState, useEffect } from 'react';

const LightboxModal = ({ item, onClose }) => {
  const images =
    item && Array.isArray(item.images) && item.images.length > 0
      ? item.images
      : item?.src
      ? [item.src]
      : [];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(item?.startIndex || 0);
  }, [item]);

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (images.length > 1 && e.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % images.length);
      }
      if (images.length > 1 && e.key === 'ArrowLeft') {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, images.length, onClose]);

  if (!item || images.length === 0) return null;

  const safeIndex = Math.min(index, images.length - 1);
  const currentSrc = images[safeIndex];
  const hasMultiple = images.length > 1;

  return (
    <div
      className="ts-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="ts-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="ts-lightbox-close"
          onClick={onClose}
          aria-label="Close preview"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <div className="position-relative bg-dark">
          <img src={currentSrc} alt={`${item.title} (${safeIndex + 1})`} className="ts-lightbox-img" />

          {hasMultiple && (
            <>
              <button
                type="button"
                className="ts-lightbox-nav ts-lightbox-prev"
                onClick={() => setIndex((prev) => (prev - 1 + images.length) % images.length)}
                aria-label="Previous photo"
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <button
                type="button"
                className="ts-lightbox-nav ts-lightbox-next"
                onClick={() => setIndex((prev) => (prev + 1) % images.length)}
                aria-label="Next photo"
              >
                <i className="bi bi-chevron-right"></i>
              </button>
              <span className="ts-lightbox-counter">
                {safeIndex + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        <div className="p-3 p-md-4 text-white">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
            <h5 className="text-white mb-0">{item.title}</h5>
            {item.category && (
              <span
                className="small fw-semibold px-2 py-1 rounded-pill"
                style={{ background: 'rgba(230, 126, 0, 0.2)', color: '#fbbf24' }}
              >
                {item.category}
              </span>
            )}
          </div>
          {item.subtitle && (
            <p className="mb-0 small" style={{ color: '#cbd5e1' }}>
              {item.subtitle}
            </p>
          )}

          {hasMultiple && (
            <div className="d-flex gap-2 mt-3 overflow-auto pb-1">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className="p-0 border-0 bg-transparent flex-shrink-0"
                  aria-label={`View photo ${idx + 1}`}
                  style={{
                    borderRadius: '8px',
                    overflow: 'hidden',
                    outline: idx === safeIndex ? '2px solid var(--ts-amber-bright)' : '2px solid transparent',
                    opacity: idx === safeIndex ? 1 : 0.6,
                  }}
                >
                  <img
                    src={src}
                    alt=""
                    style={{ width: '58px', height: '44px', objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;
