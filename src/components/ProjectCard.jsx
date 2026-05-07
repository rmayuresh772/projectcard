function ProjectCard({
  title,
  description,
  techStack,
  liveUrl,
  githubUrl,
}) {
  return (
    <div className="project-card">
      <h2>{title}</h2>

      <p className="project-description">{description}</p>

      <div className="tech-stack">
        {techStack.map((tech, index) => (
          <span key={index} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>

      <div className="project-links">
        <a href={liveUrl} target="_blank" rel="noreferrer">
          Live Demo
        </a>

        <a href={githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;