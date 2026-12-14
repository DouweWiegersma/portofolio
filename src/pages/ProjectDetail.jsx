import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { projects } from "../data/site.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const [imageOk, setImageOk] = useState(Boolean(project?.image));

  usePageTitle(project ? project.title : "Project");

  useEffect(() => {
    setImageOk(Boolean(project?.image));
  }, [project?.image]);

  if (!project) {
    return <Navigate to="/projecten" replace />;
  }

  const github = project.github?.trim();
  const live = project.live?.trim();

  return (
    <article className="wrap page">
      <header className="page-head">
        <p className="kicker">{project.year}</p>
        <h1>{project.title}</h1>
        {project.summary ? <p className="lede">{project.summary}</p> : null}
      </header>

      {project.image && imageOk ? (
        live || github ? (
          <a
            href={live || github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${project.title}, open de ${live ? "website" : "GitHub"}`}
          >
            <img
              className="project-image"
              src={project.image}
              alt=""
              onError={() => setImageOk(false)}
            />
          </a>
        ) : (
          <img
            className="project-image"
            src={project.image}
            alt=""
            onError={() => setImageOk(false)}
          />
        )
      ) : null}

      {project.description ? <p className="prose">{project.description}</p> : null}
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

      {(project.tags ?? []).length > 0 ? (
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}

      {github || live ? (
        <p className="link-row">
          {github ? (
            <a href={github} target="_blank" rel="noreferrer noopener">
              Bekijk op GitHub
            </a>
          ) : null}
          {live ? (
            <a href={live} target="_blank" rel="noreferrer noopener">
              Bekijk de site
            </a>
          ) : null}
        </p>
      ) : null}

      <p className="section-more">
        <Link to="/projecten">Alle projecten</Link>
      </p>
    </article>
  );
}
