"use client";

import { useState } from "react";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import projectData from "../../data/projects.json";

type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tech?: string[];
  website?: string | null;
  demo?: string | null;
  demoLabel?: string;
  github?: string | null;
  year?: number;
};

const projects: Project[] = projectData;
const liveProjects = projects.filter((project) => project.website);
const otherProjects = projects.filter((project) => !project.website);
const categories = ["All", ...Array.from(new Set(otherProjects.map((project) => project.category)))];

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";
const secondaryLink =
  "inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-medium text-neutral-700 hover:text-blue-700 dark:text-neutral-300 dark:hover:text-blue-300 " + focus;

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="flex min-w-0 flex-col rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mb-2 flex items-center justify-between gap-3 text-xs font-medium text-neutral-600 dark:text-neutral-400">
        <span>{project.category}</span>
        {project.website ? (
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            Live site
          </span>
        ) : project.year ? (
          <span>{project.year}</span>
        ) : null}
      </div>
      <h4 className="text-lg font-semibold leading-snug text-neutral-900 dark:text-neutral-100">
        {project.title}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {project.description}
      </p>
      {project.tech && project.tech.length > 0 && (
        <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-neutral-100 px-2 py-1 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}
      {(project.website || project.demo || project.github) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4">
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} (opens in a new tab)`}
              className={`inline-flex min-h-9 items-center gap-2 rounded-lg bg-neutral-900 px-3 text-sm font-medium text-white hover:bg-blue-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-blue-200 ${focus}`}
            >
              Visit site <FaArrowUpRightFromSquare aria-hidden="true" className="text-xs" />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.demoLabel ?? "View demo"}: ${project.title} (opens in a new tab)`}
              className={secondaryLink}
            >
              {project.demoLabel ?? "View demo"} <FaArrowUpRightFromSquare aria-hidden="true" className="text-xs" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code for ${project.title} (opens in a new tab)`}
              className={secondaryLink}
            >
              <FaGithub aria-hidden="true" /> Source code
            </a>
          )}
        </div>
      )}
    </li>
  );
}

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState("All");
  const filteredProjects = filter === "All"
    ? otherProjects
    : otherProjects.filter((project) => project.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-8">
      <h2 id="projects-title" className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
        Projects
      </h2>
      <h3 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
        Live projects
      </h3>
      <p className="mb-5 mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        Apps and client websites you can visit today.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {liveProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </ul>

      <details className="mt-8 rounded-xl border border-neutral-200 dark:border-neutral-800">
        <summary className={`cursor-pointer rounded-xl px-5 py-4 font-semibold text-neutral-900 dark:text-neutral-100 ${focus}`}>
          More projects
        </summary>
        <div className="px-4 pb-4">
          <div role="group" aria-label="Filter more projects" className="mb-5 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`min-h-9 rounded-lg px-3 text-sm font-medium ${focus} ${
                  filter === category
                    ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {filteredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </ul>
        </div>
      </details>
    </section>
  );
}
