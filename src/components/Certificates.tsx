import { useRef, useState } from 'react';
import { ExternalLink, X, ZoomIn } from 'lucide-react';
import { certificates, type Certificate } from '../content';

export default function Certificates() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Certificate | null>(null);

  const open = (c: Certificate) => {
    setActive(c);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <section className="section" id="certificates" aria-labelledby="certificates-title">
      <div className="row">
        <div className="margin-note">Training</div>
        <div className="body">
          <h2 id="certificates-title" className="section-title">
            Certificates
          </h2>
          <p className="lede">Select a certificate to see the full scan.</p>
        </div>
      </div>

      {certificates.map((c) => (
        <article className="cert row" key={c.id} aria-labelledby={`cert-${c.id}`}>
          <div className="margin-note cert-year">{c.year}</div>
          <div className="body cert-grid">
            <button
              type="button"
              className="cert-thumb"
              onClick={() => open(c)}
              aria-label={`View the full ${c.title} certificate`}
            >
              <span className="tape" aria-hidden="true" />
              <img src={c.thumb} alt="" width={c.width} height={c.height} loading="lazy" decoding="async" />
            </button>

            <div>
              <h3 id={`cert-${c.id}`}>{c.title}</h3>
              <p className="cert-issuer">{c.issuer}</p>
              <p className="cert-dates">{c.dates}</p>
              <div className="cert-details">
                {c.details.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
              <p className="cert-mark pen">
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M5 17 L 12 25 L 28 6" />
                </svg>
                {c.mark}
              </p>
              <div className="cert-actions">
                <button type="button" className="text-link" onClick={() => open(c)}>
                  <ZoomIn size={18} aria-hidden="true" />
                  View certificate
                </button>
                <a className="text-link" href={c.original} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={18} aria-hidden="true" />
                  Open original PDF
                </a>
              </div>
            </div>
          </div>
        </article>
      ))}

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-labelledby="viewer-title"
        onClick={(e) => {
          // a click on the backdrop lands on the dialog element itself
          if (e.target === e.currentTarget) close();
        }}
        onClose={() => setActive(null)}
      >
        {active && (
          <>
            <div className="viewer-bar">
              <h2 id="viewer-title">{active.title}</h2>
              <div className="viewer-bar-actions">
                <a className="text-link" href={active.original} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={18} aria-hidden="true" />
                  PDF
                </a>
                <button type="button" className="icon-btn" onClick={close} aria-label="Close certificate">
                  <X size={18} />
                </button>
              </div>
            </div>
            <img
              src={active.image}
              alt={`Scan of ${active.title}, ${active.issuer}, awarded to Winfred Kendi`}
              width={active.width}
              height={active.height}
            />
          </>
        )}
      </dialog>
    </section>
  );
}
