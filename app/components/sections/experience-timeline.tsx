import content from "../../data/content.json";

const companyMarks: Record<string, { src: string; alt: string }> = {
  lve: { src: "/companies/lve.png", alt: "La Voie Express logo" },
  sorec: { src: "/companies/sorec.png", alt: "SOREC logo" },
  chp: { src: "/companies/health.png", alt: "Moroccan Ministry of Health logo" },
  mm: { src: "/companies/marsa.png", alt: "Marsa Maroc logo" },
};

function dateLabel(date: string) {
  const [year, month] = date.split("-");
  return month ? `${new Date(`${year}-${month}-01`).toLocaleDateString("en-US", { month: "short" })} ${year}` : year;
}

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section-block" aria-labelledby="experience-title">
      <div className="section-heading"><p className="eyebrow">03 / Experience</p><div className="section-heading-row"><h2 id="experience-title">Experience.</h2></div></div>
      <ol className="experience-list">{content.experience.map((exp) => <li key={exp.id}>
        <div className="experience-brand">{companyMarks[exp.id] ? <img src={companyMarks[exp.id].src} alt={companyMarks[exp.id].alt} loading="lazy" /> : <span className="independent-mark">Independent</span>}<span className="experience-date">{dateLabel(exp.startDate)} — {exp.current ? "Present" : exp.endDate ? dateLabel(exp.endDate) : "Present"}</span></div>
        <div className="experience-main"><h3>{exp.position}</h3><p className="experience-company">{exp.company} · {exp.location}</p><p>{exp.description}</p></div>
      </li>)}</ol>
    </section>
  );
}
