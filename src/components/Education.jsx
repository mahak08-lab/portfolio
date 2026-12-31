import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolioData";
import "./Education.css";

function Education() {
  return (
    <section id="education" className="container section">
      <h2 className="section-title">Education</h2>

      {education.map((item) => (
        <article className="card info-card" key={item.degree}>
          <GraduationCap className="info-icon" size={32} />
          <div>
            <h3 className="info-title">{item.degree}</h3>
            <p className="info-text">{item.institution}</p>
            <p className="info-text">{item.period}</p>
            <p className="info-score">{item.score}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default Education;