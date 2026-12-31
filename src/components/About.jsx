import { Clock, Lightbulb, MessageCircle, RefreshCw, Users, Zap } from "lucide-react";
import { aboutParagraphs } from "../data/profileContent";
import "./About.css";

const softSkills = [
  { label: "Problem Solving", Icon: Lightbulb },
  { label: "Team Collaboration", Icon: Users },
  { label: "Communication", Icon: MessageCircle },
  { label: "Adaptability", Icon: RefreshCw },
  { label: "Time Management", Icon: Clock },
  { label: "Quick Learning", Icon: Zap },
];

function About() {
  return (
    <section id="about" className="container section">
      <h2 className="section-title">About Me</h2>

      <div className="about-grid">
        <div className="about-text">
          {aboutParagraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div>
          <h3 className="about-subtitle">Soft Skills</h3>
          <ul className="soft-grid">
            {softSkills.map(({ label, Icon }) => (
              <li className="soft-card" key={label}>
                <Icon className="soft-icon" size={24} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
