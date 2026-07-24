"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/src/types/content";
import { PhotoPlaceholder } from "@/src/components/ui/PhotoPlaceholder";

export function ProjectGrid({
  projects,
  allLabel,
  photoLabel,
  locale,
  projectsPath,
}: {
  projects: Project[];
  allLabel: string;
  photoLabel: string;
  locale: string;
  projectsPath: string;
}) {
  const [filter, setFilter] = useState("all");
  const categories = useMemo(() => [...new Set(projects.map((item) => item.category))], [projects]);
  const shown = filter === "all" ? projects : projects.filter((item) => item.category === filter);
  return (
    <>
      <div
        className="filters"
        role="group"
        aria-label={
          locale === "lv" ? "Projektu filtri" : locale === "ru" ? "Фильтры проектов" : "Project filters"
        }
      >
        <button className={filter === "all" ? "is-active" : ""} onClick={() => setFilter("all")}>
          {allLabel}
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={filter === category ? "is-active" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {shown.map((project, index) => (
          <article className="project-card" key={project.id}>
            <PhotoPlaceholder
              className={`project-card__visual project-card__visual--${index + 1}`}
              filename={`project-${project.id}-cover.png`}
              label={photoLabel}
            />
            <div className="project-card__body">
              <span>
                {project.category} · {project.location}
              </span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <small>{project.status}</small>
              <Link
                className="project-card__link"
                href={`/${locale}/${projectsPath}/${project.slug}/`}
                aria-label={project.title}
              >
                →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
