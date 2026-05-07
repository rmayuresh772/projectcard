import ProjectCard from "./ProjectCard";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "Modern responsive portfolio website built using React and Vite.",
      techStack: ["React", "CSS", "Vite"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/portfolio",
    },

    {
      title: "Todo Application",
      description:
        "Task manager application with dynamic state updates.",
      techStack: ["React", "JavaScript", "CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/todo-app",
    },

    {
      title: "Weather Dashboard",
      description:
        "Weather forecast application using API integration.",
      techStack: ["React", "API", "CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/weather-dashboard",
    },
  ];

  return (
    <section className="projects-section">
      <h1>My Projects</h1>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            techStack={project.techStack}
            liveUrl={project.liveUrl}
            githubUrl={project.githubUrl}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;