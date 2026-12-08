import { parentQuotes } from '../content';

export default function Parents() {
  return (
    <section className="section" id="parents" aria-labelledby="parents-title">
      <div className="row">
        <div className="margin-note">Parents</div>
        <div className="body">
          <h2 id="parents-title" className="section-title">
            What parents say
          </h2>
          <div className="quotes">
            {parentQuotes.map((q) => (
              <figure className="quote" key={q.quote.slice(0, 24)}>
                <blockquote>{q.quote}</blockquote>
                <figcaption>{q.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
