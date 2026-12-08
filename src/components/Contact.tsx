import { contact } from '../content';

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="row">
        <div className="margin-note">Contact</div>
        <div className="body">
          <h2 id="contact-title" className="section-title">
            Get in touch
          </h2>
          <p className="lede" style={{ marginBottom: 0 }}>
            For a teaching position, an interview or a reference request, email or call me.
          </p>
          <a className="contact-email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <dl className="contact-list">
            <dt>Phone</dt>
            <dd>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </dd>
            <dt>Location</dt>
            <dd>{contact.location}</dd>
            <dt>Referees</dt>
            <dd>Available on request</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
