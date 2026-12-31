import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";

function ProjectCard({ title, type, description, tags, features, github, demo }) {
  return (
    <article className="card project-card">
      <h3 className="project-title">{title}</h3>
      {type && <p className="project-type">{type}</p>}
      <p className="project-description">{description}</p>

      <ul className="tag-list">
        {tags.map((tag) => (
          <li className="tag" key={tag}>
            {tag}
          </li>
        ))}
      </ul>

      {features && (
        <details className="project-features">
          <summary>Key features</summary>
          <ul>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>
      )}

      {(github || demo) && (
        <div className="project-links">
          {github && (
            <a href={github} target="_blank" rel="noreferrer" className="btn btn-outline">
              <GitHubIcon size={18} /> GitHub repository
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noreferrer" className="btn btn-outline">
              <ExternalLink size={18} /> Live demo
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;