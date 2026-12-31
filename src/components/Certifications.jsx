import { Award } from "lucide-react";
import { certifications } from "../data/portfolioData";
import "./Education.css";

function Certifications() {
  return (
    <section id="certifications" className="container section">
      <h2 className="section-title">Certifications</h2>

      {certifications.map((item) => (
        <article className="card info-card" key={item.title}>
          <Award className="info-icon" size={32} />
          <div>
            <h3 className="info-title">{item.title}</h3>
            <p className="info-text">{item.issuer}</p>
            <p className="info-text">{item.period}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default Certifications;