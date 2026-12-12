import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from './context/SiteContext';

const Letterhead = () => {
  const { settings } = useSite();
  const [blankMode, setBlankMode] = useState(false);
  const [refNo, setRefNo] = useState(`TS/${new Date().getFullYear()}/001`);
  const [docDate, setDocDate] = useState(
    new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  );
  const [recipient, setRecipient] = useState(
    '[Client Name / Organization]\n[Plot / Site Location, Kampala / Wakiso]\n[Client Phone Number]'
  );
  const [subject, setSubject] = useState('RE: OFFICIAL QUOTATION & CONSTRUCTION PROPOSAL');
  const [body, setBody] = useState(
    `Dear Sir / Madam,\n\nThank you for contacting ${settings.companyName} regarding your upcoming building project. Following our discussion and site review, we are pleased to share our engineering proposal and clear cost breakdown for your consideration.\n\nAll construction works will be supervised by our qualified civil engineers using approved materials, stage-by-stage inspections, and regular progress photos and videos via your private Client Portal.\n\nShould you have any questions or wish to schedule a site walkthrough, please call us on ${settings.phoneDisplay} or WhatsApp ${settings.whatsappDisplay}.`
  );
  const [signerName, setSignerName] = useState('Eng. Sowade Sharif');
  const [signerRole, setSignerRole] = useState('CEO & Founder');

  return (
    <section className="ts-section bg-light py-4">
      <div className="container">
        {/* Controls (hidden when printing) */}
        <div className="d-print-none mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div className="d-flex flex-wrap gap-2">
              <Link to="/admin/dashboard" className="btn-ts-dark py-2 px-3">
                <i className="bi bi-arrow-left"></i>
                <span>Back to Admin</span>
              </Link>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm fw-semibold px-3"
                style={{ borderRadius: '9px' }}
                onClick={() => setBlankMode((prev) => !prev)}
              >
                <i className="bi bi-file-earmark me-1"></i>
                {blankMode ? 'Show Letter Content' : 'Blank Letterhead Mode'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-ts-primary py-2 px-4"
            >
              <i className="bi bi-printer-fill"></i>
              <span>Print / Save as PDF (A4)</span>
            </button>
          </div>

          {!blankMode && (
            <div className="bg-white rounded-3 border p-3 p-md-4 mb-4">
              <h6 className="mb-3">Edit Letterhead Details</h6>
              <div className="row g-2">
                <div className="col-sm-6 col-md-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="lh-ref">
                    Reference No.
                  </label>
                  <input
                    id="lh-ref"
                    type="text"
                    className="ts-input py-1"
                    value={refNo}
                    onChange={(e) => setRefNo(e.target.value)}
                  />
                </div>
                <div className="col-sm-6 col-md-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="lh-date">
                    Date
                  </label>
                  <input
                    id="lh-date"
                    type="text"
                    className="ts-input py-1"
                    value={docDate}
                    onChange={(e) => setDocDate(e.target.value)}
                  />
                </div>
                <div className="col-sm-6 col-md-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="lh-sname">
                    Signatory Name
                  </label>
                  <input
                    id="lh-sname"
                    type="text"
                    className="ts-input py-1"
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                  />
                </div>
                <div className="col-sm-6 col-md-3">
                  <label className="form-label small fw-semibold mb-1" htmlFor="lh-srole">
                    Signatory Title
                  </label>
                  <input
                    id="lh-srole"
                    type="text"
                    className="ts-input py-1"
                    value={signerRole}
                    onChange={(e) => setSignerRole(e.target.value)}
                  />
                </div>
                <div className="col-md-5">
                  <label className="form-label small fw-semibold mb-1" htmlFor="lh-rec">
                    Recipient (To)
                  </label>
                  <textarea
                    id="lh-rec"
                    rows="3"
                    className="ts-input py-1"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                  />
                </div>
                <div className="col-md-7">
                  <label className="form-label small fw-semibold mb-1" htmlFor="lh-sub">
                    Subject Line
                  </label>
                  <input
                    id="lh-sub"
                    type="text"
                    className="ts-input py-1 mb-2"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                  <label className="form-label small fw-semibold mb-1" htmlFor="lh-body">
                    Letter Body
                  </label>
                  <textarea
                    id="lh-body"
                    rows="4"
                    className="ts-input py-1"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Printable A4 Letterhead Preview */}
        <article className="ts-lh-sheet mx-auto">
          <div className="ts-lh-topbar" />

          <header className="ts-lh-header">
            <div className="d-flex align-items-center gap-3">
              <img
                src="/img/expendables-logo.jpg"
                alt="Expendables Civil Engineers Ltd Logo"
                style={{ width: '74px', height: '74px', objectFit: 'contain', borderRadius: '8px' }}
              />
              <div>
                <div
                  className="fw-bold"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '1.12rem',
                    color: 'var(--ts-ink)',
                    lineHeight: 1.15,
                  }}
                >
                  EXPENDABLES
                </div>
                <div
                  className="fw-bold text-uppercase"
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.12em',
                    color: 'var(--ts-amber)',
                  }}
                >
                  Civil Engineers Ltd
                </div>
                <div className="small text-muted fst-italic mt-1" style={{ fontSize: '0.72rem' }}>
                  {settings.tagline}
                </div>
              </div>
            </div>

            <div className="ts-lh-contact small text-md-end">
              <div><strong>Office:</strong> {settings.location}</div>
              <div>
                <strong>Tel:</strong> {settings.phoneDisplay} &nbsp;|&nbsp;{' '}
                <strong>WhatsApp:</strong> {settings.whatsappDisplay}
              </div>
              {settings.email && <div><strong>Email:</strong> {settings.email}</div>}
            </div>
          </header>

          {/* Subtle watermark */}
          <img src="/img/expendables-logo.jpg" alt="" className="ts-lh-watermark" />

          <main className="ts-lh-body">
            {!blankMode && (
              <>
                <div className="d-flex justify-content-between flex-wrap gap-2 mb-3 small text-muted">
                  <div><strong>Our Ref:</strong> {refNo}</div>
                  <div><strong>Date:</strong> {docDate}</div>
                </div>

                <div className="mb-3 small" style={{ whiteSpace: 'pre-line' }}>
                  <strong>To:</strong>
                  {'\n'}
                  {recipient}
                </div>

                <div
                  className="fw-bold text-uppercase pb-2 mb-3 border-bottom"
                  style={{ color: 'var(--ts-ink)', fontSize: '0.92rem' }}
                >
                  {subject}
                </div>

                <div className="small" style={{ whiteSpace: 'pre-line', lineHeight: 1.8 }}>
                  {body}
                </div>

                <div className="mt-5 small">
                  <div>Yours faithfully,</div>
                  <div
                    style={{
                      width: '180px',
                      borderBottom: '1.5px solid var(--ts-ink)',
                      margin: '38px 0 6px',
                    }}
                  />
                  <strong>{signerName}</strong>
                  <div>{signerRole}</div>
                  <div className="text-muted">{settings.companyName}</div>
                </div>
              </>
            )}
          </main>

          <footer className="ts-lh-footer">
            <div className="fw-semibold text-center mb-1" style={{ color: 'var(--ts-ink)' }}>
              House &amp; Commercial Construction • Architectural Plans &amp; BOQs • Plumbing &amp; Electrical • Roofing &amp; Stone Cladding • Renovations &amp; Compound Paving
            </div>
            <div className="d-flex justify-content-between flex-wrap gap-2">
              <span>{settings.companyName} — {settings.location}</span>
              <span>Tel: {settings.phoneDisplay} • WhatsApp: {settings.whatsappDisplay}</span>
            </div>
          </footer>

          <div className="ts-lh-bottombar" />
        </article>
      </div>
    </section>
  );
};

export default Letterhead;
