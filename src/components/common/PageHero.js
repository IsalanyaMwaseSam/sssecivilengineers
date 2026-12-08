import React from 'react';
import { Link } from 'react-router-dom';

const PageHero = ({ title, subtitle, breadcrumb }) => {
  return (
    <section
      className="ts-page-hero"
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(11, 19, 36, 0.92) 0%, rgba(27, 42, 74, 0.82) 100%), url(/img/carousel-1.jpg)',
      }}
    >
      <div className="container">
        <div className="ts-breadcrumb mb-2">
          <Link to="/">Home</Link>
          <i className="bi bi-chevron-right small opacity-50"></i>
          <span>{breadcrumb || title}</span>
        </div>
        <h1>{title}</h1>
        {subtitle && (
          <p className="mb-0" style={{ color: '#cbd5e1', maxWidth: '640px' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
