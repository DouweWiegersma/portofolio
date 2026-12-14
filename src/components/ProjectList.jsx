import { useState } from "react";

function linkLabel(live, github) {
  if (live) {
    return "Website";
  }
  if (github) {
    return "GitHub";
  }
  return "";
}

function ProjectCard({ project, titleLevel }) {
  const [failed, setFailed] = useState(!project.image);
  const Title = titleLevel;
  const live = project.live?.trim() ?? "";
  const github = project.github?.trim() ?? "";
  const href = live || github;
  const label = linkLabel(live, github);
  const showImage = Boolean(project.image) && !failed;

  const shot = (
    <>
      {showImage ? (
        <img
          src={project.image}
          alt=""
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="project-shot-fallback">{project.title}</span>
      )}
      {label ? <span className="project-go">{label}</span> : null}
    </>
  );

  return (
    <article className="project-card">
      {href ? (
        <a
          className="project-shot"
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title}, open de ${label === "Website" ? "website" : "GitHub"}`}
        >
          {shot}
        </a>
      ) : (
        <div className="project-shot">{shot}</div>
      )}
      <div className="project-copy">
        {project.year ? <p className="project-year">{project.year}</p> : null}
        <Title>{project.title}</Title>
        {project.summary ? <p>{project.summary}</p> : null}
        {project.login?.username ? (
          <dl className="project-login">
            <div>
              <dt>Gebruikersnaam</dt>
              <dd>{project.login.username}</dd>
            </div>
            <div>
              <dt>Wachtwoord</dt>
              <dd>{project.login.password}</dd>
            </div>
          </dl>
        ) : null}
        {live || github ? (
          <p className="project-links">
            {live ? (
              <a href={live} target="_blank" rel="noreferrer noopener">
                Website
              </a>
            ) : null}
            {github ? (
              <a href={github} target="_blank" rel="noreferrer noopener">
                GitHub
              </a>
            ) : null}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectList({ projects, titleLevel = "h2" }) {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} titleLevel={titleLevel} />
      ))}
    </div>
  );
}
