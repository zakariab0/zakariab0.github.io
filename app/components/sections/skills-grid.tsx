import { SiAngular, SiApple, SiDocker, SiGithub, SiLaravel, SiMongodb, SiOpenjdk, SiPhp, SiPostgresql, SiPython, SiReact, SiSpringboot, SiSwift, SiTypescript, SiAndroid } from "react-icons/si";

const tools = [
  { name: "Java", Icon: SiOpenjdk, color: "#d67627" },
  { name: "PHP", Icon: SiPhp, color: "#777bb4" },
  { name: "Python", Icon: SiPython, color: "#3776ab" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { name: "React", Icon: SiReact, color: "#1688aa" },
  { name: "Angular", Icon: SiAngular, color: "#dd0031" },
  { name: "Swift", Icon: SiSwift, color: "#f05138" },
  { name: "Laravel", Icon: SiLaravel, color: "#ff2d20" },
  { name: "Spring Boot", Icon: SiSpringboot, color: "#6db33f" },
  { name: "Docker", Icon: SiDocker, color: "#2496ed" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
  { name: "iOS", Icon: SiApple, color: "#252b33" },
  { name: "Android", Icon: SiAndroid, color: "#3ddc84" },
  { name: "GitHub", Icon: SiGithub, color: "#252b33" },
];

export default function SkillsGrid() {
  return (
    <section id="skills" className="section-block skills-section" aria-labelledby="skills-title">
      <div className="section-heading"><p className="eyebrow">04 / Toolkit</p><div className="section-heading-row"><h2 id="skills-title">Built with.</h2></div></div>
      <ul className="tool-grid" aria-label="Languages, frameworks, tools, and platforms">
        {tools.map(({ name, Icon, color }) => <li key={name}><Icon aria-hidden="true" style={{ color }} /><span>{name}</span></li>)}
      </ul>
    </section>
  );
}
