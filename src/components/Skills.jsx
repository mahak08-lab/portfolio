import { skillGroups } from "../data/portfolioData";
import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="container section">
      <h2 className="section-title">Technical skills</h2>

      <div className="card skills-stack">
        {skillGroups.map((group) => (
          <div className="skills-row" key={group.title}>
            <h3 className="skills-title">{group.title}</h3>
            <ul className="tag-list skills-tags">
              {group.skills.map((skill) => (
                <li className="tag" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;