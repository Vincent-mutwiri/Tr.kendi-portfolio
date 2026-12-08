import { Download, Mail } from 'lucide-react';
import { contact } from '../content';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="row">
        <div className="margin-note" />
        <div className="body hero-grid">
          <div>
            <h1 id="hero-name" className="hero-name">
              Tr. Kendi
              <svg className="hero-underline" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength={1} d="M4 13 C 70 6, 150 5, 296 9 M30 17 C 110 12, 200 12, 268 15" />
              </svg>
            </h1>
            <p className="hero-role">Winfred Kendi, early childhood and primary school teacher in Nairobi</p>
            <p className="hero-text">
              I teach at Bellevue Primary School in South C. Montessori-trained, KNEC-certified in ECDE,
              and building warm, well-run classrooms where young children learn to read, count and speak
              up with confidence.
            </p>
            <div className="hero-actions">
              <a className="btn btn-ink" href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                Email Tr. Kendi
              </a>
              <a className="btn btn-line" href="/resume.pdf" download="Tr_Kendi_CV.pdf">
                <Download size={18} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>

          <div className="photo-wrap">
            <figure className="photo" style={{ margin: 0 }}>
              <span className="tape tape-tl" aria-hidden="true" />
              <span className="tape tape-tr" aria-hidden="true" />
              <picture>
                <source srcSet="/profile-crop.webp" type="image/webp" />
                <img
                  src="/profile-crop.png"
                  alt="Winfred Kendi smiling, wearing a white top with a red flower brooch"
                  width={640}
                  height={800}
                  fetchPriority="high"
                />
              </picture>
              <figcaption>Winfred Kendi</figcaption>
            </figure>
            <p className="photo-note pen" aria-hidden="true">
              Teaching since 2016
              <svg viewBox="0 0 56 32">
                <path d="M4 4 C 10 20, 28 26, 50 24 M42 17 L 51 24 L 41 30" />
              </svg>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
