import { FiPhone } from "react-icons/fi";
import { SiGithub, SiLinkedin } from "react-icons/si";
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
          <div className="hero-socials" aria-label="Contact and profiles"><a href={`tel:${content.personal.phone.replace(/\s+/g, "")}`} aria-label="Call Zakaria Bounou"><FiPhone aria-hidden="true" /><span>+33 7 43 96 98 24</span></a><a href={content.personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><SiGithub aria-hidden="true" /></a><a href={content.personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><SiLinkedin aria-hidden="true" /></a></div>
          <div className="hero-intro"><p>Building web and mobile products that people use.</p><div className="hero-actions"><a className="hero-work-link" href="#projects">See my work ↓</a><a className="hero-resume-button" href="/en.pdf" download="Zakaria_Bounou_Resume_EN.pdf">Resume EN</a><a className="hero-resume-button hero-resume-button--filled" href="/fr.pdf" download="Zakaria_Bounou_CV_FR.pdf">Resume FR</a></div></div>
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
