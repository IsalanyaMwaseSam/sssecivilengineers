import React, { useState } from 'react';
import { API_BASE, parseJsonSafe } from '../../config';

const InquiryForm = ({ defaultSubject = '', compact = false }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: defaultSubject,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch(`${API_BASE}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await parseJsonSafe(response);

      if (response.ok) {
        setStatus({
          type: 'success',
          text: data.message || 'Thank you! Your inquiry has been received.',
        });
        setForm({ name: '', email: '', phone: '', subject: defaultSubject, message: '' });
      } else {
        setStatus({
          type: 'error',
          text: data.message || 'Could not send your message. Please try again.',
        });
      }
    } catch (err) {
      console.error('Inquiry submit error:', err);
      setStatus({
        type: 'error',
        text: 'Network error. Please try again or reach us directly on WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 p-md-4 rounded-3 border" style={{ borderColor: 'var(--ts-border)', boxShadow: 'var(--ts-shadow-sm)' }}>
      {status.text && (
        <div
          className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-danger'} py-2 px-3 small mb-3`}
          role="alert"
        >
          {status.text}
        </div>
      )}

      <div className="row g-3">
        <div className="col-12 col-sm-6">
          <label className="form-label small fw-semibold mb-1" htmlFor={`inq-name-${compact ? 'c' : 'f'}`}>
            Full Name *
          </label>
          <input
            id={`inq-name-${compact ? 'c' : 'f'}`}
            name="name"
            type="text"
            className="ts-input"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12 col-sm-6">
          <label className="form-label small fw-semibold mb-1" htmlFor={`inq-email-${compact ? 'c' : 'f'}`}>
            Email Address *
          </label>
          <input
            id={`inq-email-${compact ? 'c' : 'f'}`}
            name="email"
            type="email"
            className="ts-input"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        {!compact && (
          <>
            <div className="col-12 col-sm-6">
              <label className="form-label small fw-semibold mb-1" htmlFor="inq-phone">
                Phone / WhatsApp
              </label>
              <input
                id="inq-phone"
                name="phone"
                type="tel"
                className="ts-input"
                placeholder="+256 7XX XXX XXX"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label small fw-semibold mb-1" htmlFor="inq-subject">
                Project Type / Subject
              </label>
              <input
                id="inq-subject"
                name="subject"
                type="text"
                className="ts-input"
                placeholder="e.g. Residential Build, Renovation"
                value={form.subject}
                onChange={handleChange}
              />
            </div>
          </>
        )}

        <div className="col-12">
          <label className="form-label small fw-semibold mb-1" htmlFor={`inq-msg-${compact ? 'c' : 'f'}`}>
            Project Details *
          </label>
          <textarea
            id={`inq-msg-${compact ? 'c' : 'f'}`}
            name="message"
            rows={compact ? 3 : 4}
            className="ts-input"
            placeholder="Tell us about your project location, scope, and timeline..."
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="col-12">
          <button type="submit" className="btn-ts-primary w-100" disabled={submitting}>
            <span>{submitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
            <i className="bi bi-send"></i>
          </button>
        </div>
      </div>
    </form>
  );
};

export default InquiryForm;
