import { Code2, Database, Monitor, Server, Wrench } from "lucide-react";
import { skillGroups } from "../data/portfolioData";
import "./Skills.css";

const icons = { Programming: Code2, Backend: Server, Frontend: Monitor, Database, Tools: Wrench };

function Skills() {
  return (
    <section id="skills" className="container section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {skillGroups.map(({ title, skills }) => {
          const Icon = icons[title] ?? Code2;
          return (
            <article className="card skill-card" key={title}>
              <h3><Icon className="skill-icon" size={24} /> {title}</h3>
              <ul className="tag-list">
                {skills.map((skill) => (
                  <li className="tag" key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
