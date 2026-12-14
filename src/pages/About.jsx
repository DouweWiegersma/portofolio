import { Certificates } from "../components/Certificates.jsx";
import { Education } from "../components/Education.jsx";
import { certificates, education, profile } from "../data/site.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

export function About() {
  usePageTitle("Over mij");

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="kicker">{profile.place}</p>
        <h1>Over mij</h1>
      </header>
      <div className="about-grid">
        <div className="prose">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <section>
          <h2>Opleiding</h2>
          <Education items={education} variant="timeline" />
        </section>
      </div>
      <section className="certificate-section">
        <h2>Certificaten</h2>
        <Certificates items={certificates} />
      </section>
    </div>
  );
}
