import { useState } from "react";
import { ProjectList } from "../components/ProjectList.jsx";
import { projects } from "../data/site.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

function collectTags(items) {
  const tags = [];

  for (const project of items) {
    for (const tag of project.tags ?? []) {
      if (!tags.includes(tag)) {
        tags.push(tag);
      }
    }
  }

  return tags;
}

export function Projects() {
  usePageTitle("Projecten");
  const [filter, setFilter] = useState("Alles");
  const tags = collectTags(projects);
  const visible =
    filter === "Alles"
      ? projects
      : projects.filter((project) => (project.tags ?? []).includes(filter));

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="kicker">Werk</p>
        <h1>Projecten</h1>
      </header>

      {projects.length === 0 ? (
        <div className="empty-note">
          <p>
            Hier komen de projecten die je als developer hebt gemaakt. Elk project toont een foto van de website. Een klik op die foto opent de website, of GitHub als er nog geen live link is.
          </p>
          <p>
            Open <code>src/data/site.js</code> en vul daar de lijst projects in. Onderaan dat bestand staat een voorbeeld in een comment.
          </p>
        </div>
      ) : (
        <>
          {tags.length > 0 ? (
            <div className="filters" role="group" aria-label="Filter op techniek">
              {["Alles", ...tags].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="filter-button"
                  aria-pressed={filter === tag}
                  onClick={() => setFilter(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          ) : null}
          {visible.length === 0 ? (
            <p className="quiet">Geen projecten met deze techniek.</p>
          ) : (
            <ProjectList projects={visible} titleLevel="h2" />
          )}
        </>
      )}
    </div>
  );
}
