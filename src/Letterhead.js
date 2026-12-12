import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from './context/SiteContext';

const Letterhead = () => {
  const { settings } = useSite();

  const [companyName, setCompanyName] = useState(
    (settings.companyName || 'EXPENDABLES CIVIL ENGINEERS LTD').toUpperCase()
  );
  const [servicesLine1, setServicesLine1] = useState(
    'Civil Engineering, Building Construction, Architectural Design,'
  );
  const [servicesLine2, setServicesLine2] = useState(
    'Plumbing, Electrical Works, Roofing & Renovations.'
  );
  const [office, setOffice] = useState(settings.location || 'Nansana, Wakiso District, Uganda');
  const [website, setWebsite] = useState('sssecivilengineers.onrender.com');
  const [email, setEmail] = useState(settings.email || 'isalanyamwasesam@gmail.com');
  const [poBox, setPoBox] = useState('');
  const [tel, setTel] = useState(settings.phoneDisplay || '+256 751 299 834');
  const [whatsapp, setWhatsapp] = useState(settings.whatsappDisplay || '+256 787 881 296');
  const [footerSlogan, setFooterSlogan] = useState(
    settings.tagline || 'You dream it, we build it — strong, neat, and on time.'
  );
  const [exportStatus, setExportStatus] = useState('');

  const renderHeaderToDataUrl = () =>
    new Promise((resolve, reject) => {
      const W = 2400;
      const H = 468;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas not supported'));
        return;
      }

      const NAVY = '#0B1221';
      const SLATE = '#1E293B';
      const MUTED = '#334155';
      const AMBER = '#D97706';
      const LINK_BLUE = '#1D4ED8';
      const MARGIN_X = 60;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);

      const drawContent = (emblemImg) => {
        let textLeft = MARGIN_X + 20;
        if (emblemImg) {
          const eh = 216;
          const ew = Math.round(emblemImg.width * (eh / emblemImg.height));
          ctx.drawImage(emblemImg, MARGIN_X + 12, 20, ew, eh);
          textLeft = MARGIN_X + 12 + ew + 42;
        }

        const textRight = W - MARGIN_X;
        const textCenter = (textLeft + textRight) / 2;

        // Company Name (auto-sized to fit cleanly)
        const title = (companyName || 'EXPENDABLES CIVIL ENGINEERS LTD').trim().toUpperCase();
        let fontSize = 98;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        while (fontSize > 52) {
          ctx.font = `800 ${fontSize}px Calibri, "Segoe UI", Arial, sans-serif`;
          if (ctx.measureText(title).width <= textRight - textLeft - 20) break;
          fontSize -= 2;
        }
        ctx.fillStyle = NAVY;
        ctx.fillText(title, textCenter, 28);

        // FOR: Services lines
        const l1Prefix = 'FOR: ';
        const l1Rest = servicesLine1.trim();
        ctx.font = '700 35px Calibri, "Segoe UI", Arial, sans-serif';
        const prefixW = ctx.measureText(l1Prefix).width;
        ctx.font = '400 35px Calibri, "Segoe UI", Arial, sans-serif';
        const restW = ctx.measureText(l1Rest).width;
        const l1Start = textCenter - (prefixW + restW) / 2;
        const l1Y = 28 + fontSize + 24;

        ctx.textAlign = 'left';
        ctx.font = '700 35px Calibri, "Segoe UI", Arial, sans-serif';
        ctx.fillStyle = AMBER;
        ctx.fillText(l1Prefix, l1Start, l1Y);
        ctx.font = '400 35px Calibri, "Segoe UI", Arial, sans-serif';
        ctx.fillStyle = SLATE;
        ctx.fillText(l1Rest, l1Start + prefixW, l1Y);

        if (servicesLine2.trim()) {
          ctx.textAlign = 'center';
          ctx.fillText(servicesLine2.trim(), textCenter, l1Y + 44);
        }

        // Two-column contact row
        const contactY1 = 266;
        const rowGap = 46;
        const leftX = MARGIN_X + 6;
        const rightEdge = W - MARGIN_X - 6;

        ctx.textAlign = 'left';
        const drawLeftKV = (y, label, value, isLink = false) => {
          ctx.font = '700 33px Calibri, "Segoe UI", Arial, sans-serif';
          ctx.fillStyle = NAVY;
          ctx.fillText(label, leftX, y);
          const lw = ctx.measureText(label).width;
          ctx.font = '400 33px Calibri, "Segoe UI", Arial, sans-serif';
          ctx.fillStyle = isLink ? LINK_BLUE : MUTED;
          ctx.fillText(value, leftX + lw, y);
          if (isLink && value) {
            const vw = ctx.measureText(value).width;
            ctx.strokeStyle = LINK_BLUE;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(leftX + lw, y + 36);
            ctx.lineTo(leftX + lw + vw, y + 36);
            ctx.stroke();
          }
        };

        drawLeftKV(contactY1, 'OFFICE: ', office.trim());
        drawLeftKV(contactY1 + rowGap, 'WEB: ', website.trim(), true);
        drawLeftKV(contactY1 + rowGap * 2, 'EMAIL: ', email.trim(), true);

        const drawRightKV = (y, label, value) => {
          if (!value) return;
          ctx.font = '400 33px Calibri, "Segoe UI", Arial, sans-serif';
          const vw = ctx.measureText(value).width;
          ctx.font = '700 33px Calibri, "Segoe UI", Arial, sans-serif';
          const lw = ctx.measureText(label).width;
          const startX = rightEdge - (lw + vw);
          ctx.textAlign = 'left';
          ctx.fillStyle = NAVY;
          ctx.fillText(label, startX, y);
          ctx.font = '400 33px Calibri, "Segoe UI", Arial, sans-serif';
          ctx.fillStyle = MUTED;
          ctx.fillText(value, startX + lw, y);
        };

        if (poBox.trim()) {
          drawRightKV(contactY1, 'P.O. Box: ', poBox.trim());
        }
        drawRightKV(contactY1 + rowGap, 'Tel: ', tel.trim());
        drawRightKV(contactY1 + rowGap * 2, 'WhatsApp: ', whatsapp.trim());

        // Crisp double horizontal rule
        const ruleY = contactY1 + rowGap * 2 + 56;
        ctx.fillStyle = NAVY;
        ctx.fillRect(MARGIN_X, ruleY, W - MARGIN_X * 2, 8);
        ctx.fillStyle = AMBER;
        ctx.fillRect(MARGIN_X, ruleY + 13, W - MARGIN_X * 2, 5);

        resolve(canvas.toDataURL('image/png'));
      };

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => drawContent(img);
      img.onerror = () => drawContent(null);
      img.src = '/img/expendables-emblem.png';
    });

  const handleDownloadHeaderPng = async () => {
    try {
      setExportStatus('Generating high-resolution PNG header...');
      const dataUrl = await renderHeaderToDataUrl();
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'expendables-letterhead-header.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setExportStatus('Header image downloaded! Paste it into Word, Excel BOQs, or Google Docs.');
    } catch {
      setExportStatus('Could not export PNG. Try downloading the ready-made header image below.');
    }
  };

  const handleDownloadCustomWordDoc = async () => {
    try {
      setExportStatus('Building editable Word letterhead...');
      const headerPng = await renderHeaderToDataUrl();
      const esc = (str) =>
        String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');

      const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>${esc(companyName)} Letterhead</title>
<style>
  @page Section1 {
    size: 210mm 297mm;
    margin: 12mm 15mm 18mm 15mm;
    mso-header-margin: 8mm;
    mso-footer-margin: 10mm;
  }
  div.Section1 { page: Section1; }
  body { font-family: Calibri, Arial, sans-serif; color: #1E293B; margin: 0; }
  .header-img { width: 100%; height: auto; display: block; margin-bottom: 14pt; }
  .footer-note {
    border-top: 1px solid #CBD5E1;
    padding-top: 6pt;
    margin-top: 240pt;
    text-align: right;
    font-style: italic;
    font-size: 9.5pt;
    color: #1E3A5F;
  }
</style>
</head>
<body>
  <div class="Section1">
    <img class="header-img" src="${headerPng}" alt="${esc(companyName)} Letterhead Header" />
    <p style="font-size:11pt;">&nbsp;</p>
    <p class="footer-note">${esc(footerSlogan)}</p>
  </div>
</body>
</html>`;

      const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Expendables-Custom-Letterhead.doc';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setExportStatus('Custom Word document (.doc) downloaded! Open it in Microsoft Word to type your BOQ, quotation, or letter.');
    } catch {
      setExportStatus('Could not build custom Word file.');
    }
  };

  return (
    <section className="ts-section bg-light py-4">
      <div className="container">
        {/* Controls (hidden when printing) */}
        <div className="d-print-none mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div className="d-flex flex-wrap align-items-center gap-2">
              <Link to="/admin/dashboard" className="btn-ts-dark py-2 px-3">
                <i className="bi bi-arrow-left"></i>
                <span>Back to Admin</span>
              </Link>
              <a
                href="/downloads/Expendables-Letterhead-Template.docx"
                download="Expendables-Letterhead-Template.docx"
                className="btn-ts-primary py-2 px-3"
              >
                <i className="bi bi-file-earmark-word-fill"></i>
                <span>Download Word Template (.docx)</span>
              </a>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadHeaderPng}
                className="btn btn-outline-dark btn-sm fw-semibold px-3 py-2"
                style={{ borderRadius: '9px' }}
              >
                <i className="bi bi-image me-1"></i>
                Download Header Image (PNG)
              </button>
              <button
                type="button"
                onClick={handleDownloadCustomWordDoc}
                className="btn btn-outline-primary btn-sm fw-semibold px-3 py-2"
                style={{ borderRadius: '9px' }}
              >
                <i className="bi bi-file-word me-1"></i>
                Export Edited Word (.doc)
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn btn-outline-secondary btn-sm fw-semibold px-3 py-2"
                style={{ borderRadius: '9px' }}
              >
                <i className="bi bi-printer-fill me-1"></i>
                Print Blank A4
              </button>
            </div>
          </div>

          {exportStatus && (
            <div className="alert alert-success py-2 px-3 small mb-3 d-flex align-items-center justify-content-between">
              <span>
                <i className="bi bi-check-circle-fill me-2"></i>
                {exportStatus}
              </span>
              <button
                type="button"
                className="btn-close btn-sm"
                aria-label="Dismiss"
                onClick={() => setExportStatus('')}
              />
            </div>
          )}

          <div className="bg-white rounded-3 border p-3 p-md-4 mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div>
                <h6 className="mb-0">Reusable Document Header (For BOQs, Quotations, Invoices &amp; Letters)</h6>
                <p className="small text-muted mb-0">
                  Edit any detail below (for example when you add your custom domain or P.O. Box), then download the Header PNG or Word file.
                </p>
              </div>
            </div>

            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-name">
                  Company Name
                </label>
                <input
                  id="lh-name"
                  type="text"
                  className="ts-input py-1"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-office">
                  Office Address
                </label>
                <input
                  id="lh-office"
                  type="text"
                  className="ts-input py-1"
                  value={office}
                  onChange={(e) => setOffice(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-s1">
                  FOR: Services (Line 1)
                </label>
                <input
                  id="lh-s1"
                  type="text"
                  className="ts-input py-1"
                  value={servicesLine1}
                  onChange={(e) => setServicesLine1(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-s2">
                  Services (Line 2)
                </label>
                <input
                  id="lh-s2"
                  type="text"
                  className="ts-input py-1"
                  value={servicesLine2}
                  onChange={(e) => setServicesLine2(e.target.value)}
                />
              </div>
              <div className="col-sm-6 col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-web">
                  Website (WEB:)
                </label>
                <input
                  id="lh-web"
                  type="text"
                  className="ts-input py-1"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="col-sm-6 col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-email">
                  Email (EMAIL:)
                </label>
                <input
                  id="lh-email"
                  type="text"
                  className="ts-input py-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="col-sm-6 col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-pobox">
                  P.O. Box (Optional)
                </label>
                <input
                  id="lh-pobox"
                  type="text"
                  className="ts-input py-1"
                  placeholder="e.g. P.O. Box 098, Wakiso"
                  value={poBox}
                  onChange={(e) => setPoBox(e.target.value)}
                />
              </div>
              <div className="col-sm-6 col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-tel">
                  Phone (Tel:)
                </label>
                <input
                  id="lh-tel"
                  type="text"
                  className="ts-input py-1"
                  value={tel}
                  onChange={(e) => setTel(e.target.value)}
                />
              </div>
              <div className="col-sm-6 col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-wa">
                  WhatsApp
                </label>
                <input
                  id="lh-wa"
                  type="text"
                  className="ts-input py-1"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small fw-semibold mb-1" htmlFor="lh-slogan">
                  Bottom Footer Slogan
                </label>
                <input
                  id="lh-slogan"
                  type="text"
                  className="ts-input py-1"
                  value={footerSlogan}
                  onChange={(e) => setFooterSlogan(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean Header-Only A4 Letterhead Sheet */}
        <article
          className="ts-lh-sheet mx-auto bg-white"
          style={{
            maxWidth: '210mm',
            minHeight: '297mm',
            padding: '12mm 14mm 14mm',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 10px 35px rgba(15, 23, 42, 0.1)',
            border: '1px solid #e2e8f0',
          }}
        >
          {/* Classic Document Header matching Reference */}
          <header>
            <div className="d-flex align-items-center gap-3 mb-2">
              <img
                src="/img/expendables-emblem.png"
                alt="Expendables Civil Engineers Ltd Emblem"
                style={{ width: '74px', height: '84px', objectFit: 'contain', flexShrink: 0 }}
              />
              <div className="flex-grow-1 text-center">
                <div
                  className="fw-bold text-uppercase"
                  style={{
                    fontFamily: "Calibri, 'Plus Jakarta Sans', Arial, sans-serif",
                    fontSize: 'clamp(1.15rem, 2.5vw, 1.85rem)',
                    color: '#0B1221',
                    lineHeight: 1.1,
                    letterSpacing: '0.01em',
                  }}
                >
                  {companyName}
                </div>
                <div
                  className="mt-1"
                  style={{
                    fontSize: '0.8rem',
                    color: '#1E293B',
                    lineHeight: 1.35,
                  }}
                >
                  <strong style={{ color: '#D97706' }}>FOR:</strong> {servicesLine1}
                  {servicesLine2 && (
                    <>
                      <br />
                      {servicesLine2}
                    </>
                  )}
                </div>
              </div>
            </div>

            <div
              className="d-flex flex-wrap justify-content-between align-items-end gap-2 mt-2 pb-2"
              style={{ fontSize: '0.78rem', color: '#334155', lineHeight: 1.48 }}
            >
              <div>
                <div>
                  <strong style={{ color: '#0B1221' }}>OFFICE:</strong> {office}
                </div>
                <div>
                  <strong style={{ color: '#0B1221' }}>WEB:</strong>{' '}
                  <span style={{ color: '#1D4ED8', textDecoration: 'underline' }}>{website}</span>
                </div>
                <div>
                  <strong style={{ color: '#0B1221' }}>EMAIL:</strong>{' '}
                  <span style={{ color: '#1D4ED8', textDecoration: 'underline' }}>{email}</span>
                </div>
              </div>

              <div className="text-sm-end">
                {poBox && (
                  <div>
                    <strong style={{ color: '#0B1221' }}>P.O. Box:</strong> {poBox}
                  </div>
                )}
                <div>
                  <strong style={{ color: '#0B1221' }}>Tel:</strong> {tel}
                </div>
                <div>
                  <strong style={{ color: '#0B1221' }}>WhatsApp:</strong> {whatsapp}
                </div>
              </div>
            </div>

            {/* Double Divider Line */}
            <div style={{ height: '3.5px', background: '#0B1221' }} />
            <div style={{ height: '2px', background: '#D97706', marginTop: '2.5px' }} />
          </header>

          {/* Completely Blank Document Body Area */}
          <main className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
            <div
              className="d-print-none text-center text-muted px-4 py-5 rounded-3"
              style={{ border: '1.5px dashed #cbd5e1', maxWidth: '460px' }}
            >
              <i className="bi bi-file-earmark-spreadsheet fs-2 d-block mb-2 text-secondary"></i>
              <div className="fw-semibold text-dark small mb-1">
                Clean Document Workspace
              </div>
              <div className="small">
                This area prints completely blank. Use the <strong>Word Template (.docx)</strong> or{' '}
                <strong>Header Image (PNG)</strong> above to place your BOQs, quotations, invoices, or letters underneath this header.
              </div>
            </div>
          </main>

          {/* Subtle Bottom Right Footer Slogan */}
          <footer
            className="pt-2 text-end fst-italic"
            style={{
              borderTop: '1px solid #cbd5e1',
              fontSize: '0.78rem',
              color: '#1E3A5F',
            }}
          >
            {footerSlogan}
          </footer>
        </article>
      </div>
    </section>
  );
};

export default Letterhead;
