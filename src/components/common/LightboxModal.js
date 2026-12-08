import React, { useEffect } from 'react';

const LightboxModal = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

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
        <img src={item.src} alt={item.title} className="ts-lightbox-img" />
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
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;
