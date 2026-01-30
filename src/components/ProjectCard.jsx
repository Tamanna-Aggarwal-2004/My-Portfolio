import React from "react";
import "../styles/ProjectCard.css";

const ProjectCard = ({
  title,
  description,
  techStack,
  github,
  live,
  impact,
  image,
}) => {
  return (
    <div className="project-card">

      {/* Project Screenshot */}
      <div className="project-image-wrapper">
        <img src={image} alt={title} className="project-image" />
      </div>

      {/* Content */}
      <div className="project-content">
        <h3 className="project-title">{title}</h3>

        <p className="project-description">{description}</p>

        {impact && <p className="project-impact">{impact}</p>}

        <p className="project-tech">
          <span>Tech Stack:</span> {techStack.join(", ")}
        </p>

        <div className="project-buttons">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn outline"
            >
              View Code
            </a>
          )}

          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn solid"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>

    </div>
  );
};

export default ProjectCard;
