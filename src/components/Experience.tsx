import { roles } from '../content';

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="row">
        <div className="margin-note">Experience</div>
        <div className="body">
          <h2 id="experience-title" className="section-title">
            Where I have taught
          </h2>
        </div>
      </div>

      {roles.map((r) => (
        <article className="role row" key={r.school}>
          <div className="margin-note role-years">{r.years}</div>
          <div className="body">
            <h3>{r.school}</h3>
            <p className="role-meta">
              {r.title}, {r.place}
            </p>
            <ul className="ruled-list">
              {r.duties.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
