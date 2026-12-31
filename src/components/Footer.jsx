import { Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import "./Footer.css";

const year = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} {personalInfo.name}
        </p>

        <div className="footer-links">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;