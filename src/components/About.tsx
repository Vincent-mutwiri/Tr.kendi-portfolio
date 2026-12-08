import { profile, qualities, skills } from '../content';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="row">
        <div className="margin-note">About</div>
        <div className="body">
          <h2 id="about-title" className="section-title">
            A caring, organised classroom
          </h2>
          <div className="profile-text">
            {profile.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>

          <div className="two-lists">
            <div>
              <h3 className="list-title">What I bring to a class</h3>
              <ul className="ruled-list skills-list">
                {skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="list-title">What colleagues can count on</h3>
              <ul className="ruled-list">
                {qualities.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
