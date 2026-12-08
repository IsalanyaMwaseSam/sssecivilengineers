import React, { useState } from 'react';
import { API_BASE, parseJsonSafe } from '../../config';
import { useSite } from '../../context/SiteContext';

const SERVICE_OPTIONS = [
  'Build a Family House',
  'Rentals / Apartments',
  'Commercial Building',
  'Renovation or Repairs',
  'House Plan & Budget (BOQ)',
  'Plumbing & Electrical Work',
  'Roofing, Stone Cladding or Pool',
  'Compound Paving & Perimeter Wall',
];

const BUDGET_OPTIONS = [
  'Not sure yet — please advise me',
  'Under UGX 50M',
  'UGX 50M – 150M',
  'UGX 150M – 350M',
  'Above UGX 350M',
];

const CONTACT_METHODS = ['WhatsApp', 'Phone Call', 'Site Visit', 'Email'];

const InquiryForm = ({ defaultService = 'Build a Family House', compact = false }) => {
  const { whatsappUrl } = useSite();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: defaultService,
    location: '',
    preferredDate: '',
    budgetRange: BUDGET_OPTIONS[0],
    contactMethod: 'WhatsApp',
    message: '',
    website: '', // Hidden anti-spam honeypot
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
        body: JSON.stringify({
          ...form,
          subject: `${form.serviceType}${form.location ? ` — ${form.location}` : ''}`,
        }),
      });
      const data = await parseJsonSafe(response);

      if (response.ok) {
        setStatus({
          type: 'success',
          text:
            data.message ||
            'Thank you! We received your request and our engineer will reach out shortly.',
        });
        setForm({
          name: '',
          phone: '',
          email: '',
          serviceType: defaultService,
          location: '',
          preferredDate: '',
          budgetRange: BUDGET_OPTIONS[0],
          contactMethod: 'WhatsApp',
          message: '',
          website: '',
        });
      } else {
        setStatus({
          type: 'error',
          text: data.message || 'Could not send your message. Please try again.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: 'Could not reach the server right now. Please tap WhatsApp below to talk to our engineer directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-3 border"
      style={{ borderColor: 'var(--ts-border)', boxShadow: 'var(--ts-shadow-sm)' }}
    >
      <div className="mb-3">
        <h5 className="mb-1">Book a Free Consultation or Site Visit</h5>
        <p className="small text-muted mb-0">
          Tell us what you want to build and how you prefer we reach you — no pressure, free honest advice.
        </p>
      </div>

      {/* Hidden spam honeypot */}
      <div style={{ display: 'none' }} aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex="-1"
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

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
            Your Name *
          </label>
          <input
            id={`inq-name-${compact ? 'c' : 'f'}`}
            name="name"
            type="text"
            className="ts-input"
            placeholder="e.g. Sarah Namukasa"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12 col-sm-6">
          <label className="form-label small fw-semibold mb-1" htmlFor={`inq-phone-${compact ? 'c' : 'f'}`}>
            Phone / WhatsApp Number *
          </label>
          <input
            id={`inq-phone-${compact ? 'c' : 'f'}`}
            name="phone"
            type="tel"
            className="ts-input"
            placeholder="+256 7XX XXX XXX"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12 col-sm-6">
          <label className="form-label small fw-semibold mb-1" htmlFor={`inq-service-${compact ? 'c' : 'f'}`}>
            What Do You Need Help With?
          </label>
          <select
            id={`inq-service-${compact ? 'c' : 'f'}`}
            name="serviceType"
            className="ts-input"
            value={form.serviceType}
            onChange={handleChange}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-sm-6">
          <label className="form-label small fw-semibold mb-1" htmlFor={`inq-loc-${compact ? 'c' : 'f'}`}>
            Plot / Site Location
          </label>
          <input
            id={`inq-loc-${compact ? 'c' : 'f'}`}
            name="location"
            type="text"
            className="ts-input"
            placeholder="e.g. Gayaza, Kira, Nansana, Entebbe"
            value={form.location}
            onChange={handleChange}
          />
        </div>

        {!compact && (
          <>
            <div className="col-12 col-sm-6">
              <label className="form-label small fw-semibold mb-1" htmlFor="inq-email">
                Email Address (optional)
              </label>
              <input
                id="inq-email"
                name="email"
                type="email"
                className="ts-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label small fw-semibold mb-1" htmlFor="inq-budget">
                Rough Budget (optional)
              </label>
              <select
                id="inq-budget"
                name="budgetRange"
                className="ts-input"
                value={form.budgetRange}
                onChange={handleChange}
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label small fw-semibold mb-1" htmlFor="inq-date">
                Preferred Call or Site Visit Date
              </label>
              <input
                id="inq-date"
                name="preferredDate"
                type="date"
                className="ts-input"
                value={form.preferredDate}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 col-sm-6">
              <div className="form-label small fw-semibold mb-1">How Should We Contact You?</div>
              <div className="d-flex flex-wrap gap-1">
                {CONTACT_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, contactMethod: method }))}
                    className={`ts-choice-btn py-1 px-2${
                      form.contactMethod === method ? ' active' : ''
                    }`}
                    style={{ fontSize: '0.76rem' }}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="col-12">
          <label className="form-label small fw-semibold mb-1" htmlFor={`inq-msg-${compact ? 'c' : 'f'}`}>
            Tell Us About Your Project *
          </label>
          <textarea
            id={`inq-msg-${compact ? 'c' : 'f'}`}
            name="message"
            rows={compact ? 3 : 4}
            className="ts-input"
            placeholder="Example: I have a 50x100 plot in Wakiso and want to build a 3-bedroom house. Can we talk about the plan and budget?"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="col-12 d-flex flex-column flex-sm-row gap-2">
          <button type="submit" className="btn-ts-primary flex-grow-1" disabled={submitting}>
            <span>{submitting ? 'Sending...' : 'Request Free Consultation'}</span>
            <i className="bi bi-send"></i>
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ts-whatsapp"
          >
            <i className="fab fa-whatsapp"></i>
            <span>WhatsApp Instead</span>
          </a>
        </div>
      </div>
    </form>
  );
};

export default InquiryForm;
