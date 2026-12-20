import content from "../../data/content.json";

export default function Achievements() {
  return (
    <section id="achievements" className="section-block awards-section" aria-labelledby="awards-title">
      <div className="section-heading"><p className="eyebrow">02 / Awards</p><div className="section-heading-row"><h2 id="awards-title">Recognition.</h2></div></div>
      <ol className="awards-list">{content.achievements.map((achievement, index) => <li key={achievement.id}><span className="award-index">{String(index + 1).padStart(2, "0")}</span><div className="award-title"><img src={achievement.logo} alt="" loading="lazy" /><h3>{achievement.title}</h3></div><div className="award-meta"><span>{achievement.date}</span>{"url" in achievement && achievement.url && <a href={achievement.url} target="_blank" rel="noopener noreferrer">View ↗</a>}</div></li>)}</ol>
    </section>
  );
}
