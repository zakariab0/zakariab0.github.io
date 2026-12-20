import content from "../../data/content.json";

function dateLabel(date: string) {
  const [year, month] = date.split("-");
  return month ? `${new Date(`${year}-${month}-01`).toLocaleDateString("en-US", { month: "short" })} ${year}` : year;
}

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section-block" aria-labelledby="experience-title">
      <div className="section-heading"><p className="eyebrow">03 / Experience</p><div className="section-heading-row"><h2 id="experience-title">Experience.</h2></div></div>
      <ol className="experience-list">{content.experience.map((exp) => <li key={exp.id}><div className="experience-date">{dateLabel(exp.startDate)} — {exp.current ? "Present" : exp.endDate ? dateLabel(exp.endDate) : "Present"}</div><div className="experience-main"><h3>{exp.position}</h3><p className="experience-company">{exp.company} · {exp.location}</p><p>{exp.description}</p></div></li>)}</ol>
    </section>
  );
}
