import { ArrowRight, Download } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { availability, heroIntro, photo, stack } from "../data/profileContent";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import "./Hero.css";

const apiData = {
  name: personalInfo.name,
  role: personalInfo.role,
  stack,
  education: "MCA",
  availability,
};

// Colours a text value like JSON
const Text = ({ children }) => <span className="json-string">&quot;{children}&quot;</span>;

function Hero() {
  const entries = Object.entries(apiData);

  return (
    <section id="home" className="container section hero">
      <div>
        <p className="hero-badge">
          <span className="hero-dot" /> {availability}
        </p>
        <h1 className="hero-name gradient-text">{personalInfo.name}</h1>
        <h2 className="hero-role">{personalInfo.role}</h2>
        <p className="hero-intro">{heroIntro}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={18} />
          </a>
          <a href={personalInfo.resume} download className="btn btn-outline">
            <Download size={18} /> Download Resume
          </a>
        </div>

        <div className="hero-socials">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon size={22} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon size={22} />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="photo-frame">
          <img src={photo} alt="Mahak Gupta - Java Full Stack Developer" className="hero-photo" />
        </div>

        <div className="api-panel">
          <div className="api-header">
            <span className="api-method">GET</span>
            <span>/api/developer</span>
            <span className="api-status">200 OK</span>
          </div>
          <div className="api-body">
            <div>{"{"}</div>
            {entries.map(([key, value], i) => (
              <div className="json-line" key={key}>
                <span className="json-key">&quot;{key}&quot;</span>:{" "}
                {Array.isArray(value) ? (
                  <>
                    [
                    {value.map((item, n) => (
                      <span key={item}>
                        <Text>{item}</Text>
                        {n < value.length - 1 && ", "}
                      </span>
                    ))}
                    ]
                  </>
                ) : (
                  <Text>{value}</Text>
                )}
                {i < entries.length - 1 && ","}
              </div>
            ))}
            <div>{"}"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
