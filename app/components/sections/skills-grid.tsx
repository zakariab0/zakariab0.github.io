import content from "../../data/content.json";

export default function SkillsGrid() {
  const groups = [
    { title: "Backend", items: content.skills.backend.map((skill) => [skill.name, ...skill.frameworks].join(" / ")).join(" · ") },
    { title: "Web & mobile", items: content.skills.frontend.map((skill) => skill.name).join(" · ") },
    { title: "Infrastructure", items: content.skills.devops.map((skill) => skill.name).join(" · ") },
    { title: "APIs & testing", items: [...content.skills.apis, ...content.skills.testing.map((skill) => skill.name)].join(" · ") },
  ];
  return (
    <section id="skills" className="section-block skills-section" aria-labelledby="skills-title"><div className="section-heading"><p className="eyebrow">04 / Skills</p><div className="section-heading-row"><h2 id="skills-title">Stack.</h2></div></div><div className="skills-grid">{groups.map((group) => <div key={group.title}><h3>{group.title}</h3><p>{group.items}</p></div>)}</div></section>
  );
}
