import { useState } from "react";
import { Copy, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import "./Contact.css";

function Contact() {
  const [copyMessage, setCopyMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopyMessage("Email address copied.");
    } catch {
      setCopyMessage("Copy failed. Please select the address and copy it.");
    }
  };

  return (
    <section id="contact" className="container section">
      <div className="card contact-card">
        <h2 className="section-title contact-title">Contact me</h2>
        <p className="contact-text">
          I am looking for an entry-level developer role. Email me or connect
          with me on LinkedIn.
        </p>
        <p className="contact-email">{personalInfo.email}</p>

        <div className="contact-actions">
          <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
            <Mail size={18} /> Send email
          </a>
          <button type="button" className="btn btn-outline contact-copy" onClick={copyEmail}>
            <Copy size={18} /> Copy email
          </button>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn btn-outline">
            <GitHubIcon size={18} /> GitHub
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
            <LinkedInIcon size={18} /> LinkedIn
          </a>
        </div>

        <p className="contact-status" role="status">
          {copyMessage}
        </p>
      </div>
    </section>
  );
}

export default Contact;