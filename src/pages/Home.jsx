import { useState } from "react";
import { Link } from "react-router-dom";
import { Education } from "../components/Education.jsx";
import { ProjectList } from "../components/ProjectList.jsx";
import { SocialList } from "../components/SocialList.jsx";
import { education, profile, projects, skills, socials } from "../data/site.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

function SkillItem({ skill }) {
  const [failed, setFailed] = useState(false);

  return (
    <li>
      {skill.logo && !failed ? (
        <span className="skill-logo">
          <img src={skill.logo} alt="" onError={() => setFailed(true)} />
        </span>
      ) : null}
      {skill.name}
    </li>
  );
}

function skillGroups(items) {
  const groups = [];

  for (const skill of items) {
    const existing = groups.find((group) => group.name === skill.group);
    if (existing) {
      existing.skills.push(skill);
    } else {
      groups.push({ name: skill.group, skills: [skill] });
    }
  }

  return groups;
}

export function Home() {
  usePageTitle(profile.role);
  const [firstName, ...restName] = profile.name.split(" ");
  const groups = skillGroups(skills);

  return (
    <>
      <section className="hero-band">
        <div className="wrap hero">
          <div className="hero-copy">
            <p className="kicker">Portfolio</p>
            <h1>
              <span>{firstName}</span>
              <span>{restName.join(" ")}</span>
            </h1>
            <p className="role-line">
              {profile.role} uit {profile.place}
            </p>
            <p className="lede">{profile.intro}</p>
            <SocialList socials={socials} />
          </div>
        </div>
      </section>

      <section className="skill-band">
        <div className="wrap section">
          <h2>Skills</h2>
          <div className="skill-groups">
            {groups.map((group, index) => (
              <article key={group.name}>
                <p className="skill-index">{String(index + 1).padStart(2, "0")}</p>
                <h3>{group.name}</h3>
                <ul className="skill-names">
                  {group.skills.map((skill) => (
                    <SkillItem key={skill.name} skill={skill} />
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="section">
          <h2>Opleiding</h2>
          <Education items={education} variant="strip" />
        </section>

        <section className="section">
          <h2>Projecten</h2>
          {projects.length === 0 ? (
            <p className="quiet">
              Werk dat ik als developer heb gemaakt, komt op de{" "}
              <Link to="/projecten">projectpagina</Link>.
            </p>
          ) : (
            <>
              <ProjectList projects={projects.slice(0, 3)} titleLevel="h3" />
              <p className="section-more">
                <Link to="/projecten">Alle projecten</Link>
              </p>
            </>
          )}
        </section>
      </div>
    </>
  );
}
