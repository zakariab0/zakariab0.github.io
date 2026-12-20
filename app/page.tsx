import ExperienceTimeline from "./components/sections/experience-timeline";
import SkillsGrid from "./components/sections/skills-grid";
import ProjectsShowcase from "./components/sections/projects-showcase";
import Achievements from "./components/sections/achievements";
import content from "./data/content.json";

export const revalidate = 86400;

export default function Page() {
  return (
    <>
      <nav className="masthead" aria-label="Primary navigation">
        <a className="wordmark" href="#top">Zakaria Bounou<span>.</span></a>
        <div className="masthead-links"><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#achievements">Awards</a></div>
        <a className="masthead-contact" href={`mailto:${content.personal.email}`}>Contact <span aria-hidden="true">↗</span></a>
      </nav>

      <header id="top" className="hero">
        <p className="hero-topline">Software engineer · France</p>
        <h1>Zakaria<br /><em>Bounou.</em></h1>
        <div className="hero-bottom">
          <p className="hero-role"><span className="hero-signal" aria-hidden="true" />Full-Stack & Mobile Software Engineer</p>
          <div className="hero-intro"><p>Building web and mobile products that people use.</p><div className="hero-actions"><a href="#projects">See my work ↓</a><a href="/en.pdf" download="Zakaria_Bounou_Resume_EN.pdf">Resume EN ↗</a><a href="/fr.pdf" download="Zakaria_Bounou_CV_FR.pdf">CV FR ↗</a></div></div>
        </div>
      </header>

      <main>
        <ProjectsShowcase />
        <Achievements />
        <ExperienceTimeline />
        <SkillsGrid />
      </main>
    </>
  );
}
