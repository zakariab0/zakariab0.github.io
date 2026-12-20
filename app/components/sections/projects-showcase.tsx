import projectData from "../../data/projects.json";

type Project = {
  slug: string;
  title: string;
  category: string;
  website?: string | null;
  github?: string | null;
  year?: number;
  logo?: string;
  regions?: { name: string; flag: string }[];
};

const projects: Project[] = projectData;
const liveProjects = projects.filter((project) => project.website);
const otherProjects = projects.filter((project) => !project.website);

function LiveProject({ project, index }: { project: Project; index: number }) {
  return (
    <li className={`work-item work-item--${project.slug}`}>
      <a className="work-visual" href={project.website!} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} website in a new tab`}>
        {project.logo && <img src={project.logo} alt={`${project.title} logo`} loading={index > 1 ? "lazy" : "eager"} />}
        {project.regions && <span className="work-regions">{project.regions.map((region) => <span className="work-region" key={region.name}><img src={region.flag} alt="" loading="lazy" />{region.name}</span>)}</span>}
        <span className="work-visual-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="work-caption">
        <span className="work-number">{String(index + 1).padStart(2, "0")} / {project.category}</span>
        <div className="work-heading"><h3><a href={project.website!} target="_blank" rel="noopener noreferrer">{project.title}</a></h3><a className="text-link work-visit" href={project.website!} target="_blank" rel="noopener noreferrer">Visit site ↗</a></div>
      </div>
    </li>
  );
}

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="section-block" aria-labelledby="projects-title">
      <div className="section-heading"><p className="eyebrow">01 / Work</p><div className="section-heading-row"><h2 id="projects-title">Selected projects.</h2><p>Products and websites.</p></div></div>
      <ul className="work-grid">{liveProjects.map((project, index) => <LiveProject key={project.slug} project={project} index={index} />)}</ul>
      <details className="archive"><summary>Other projects <span aria-hidden="true">+</span></summary><ul className="archive-list">{otherProjects.map((project) => <li key={project.slug}><div><span className="archive-category">{project.category} {project.year ? `· ${project.year}` : ""}</span><h3>{project.title}</h3></div>{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Source ↗</a>}</li>)}</ul></details>
    </section>
  );
}
