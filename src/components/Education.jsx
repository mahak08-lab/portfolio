import { BookOpen, GraduationCap, School } from "lucide-react";
import { education } from "../data/portfolioData";
import "./Education.css";

const icons = [GraduationCap, GraduationCap, BookOpen, School];

function Education() {
  return (
    <section id="education" className="container section">
      <h2 className="section-title">Education</h2>
      <ol className="timeline">
        {education.map((item, i) => {
          const Icon = icons[i] ?? School;
          return (
            <li className="timeline-item" key={item.degree}>
              <span className="timeline-dot"><Icon size={20} /></span>
              <article className="card">
                <p className="timeline-year">{item.year}</p>
                <h3 className="info-title">{item.degree}</h3>
                {item.school && <p className="info-text">{item.school}</p>}
                <p className="info-text">{item.board}</p>
                <p className="info-score">{item.score}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default Education;
