function Project({
  projects,
  setProjects,
}) {
  const addProject = () => {
    setProjects([
      ...projects,
      {
        id: Date.now(),
        projectName: "",
        description: "",
        technologies: "",
        githubLink: "",
        liveDemoLink: "",
      },
    ]);
  };

  const handleChange = (
    id,
    field,
    value
  ) => {
    setProjects(
      projects.map((project) =>
        project.id === id
          ? {
              ...project,
              [field]: value,
            }
          : project
      )
    );
  };

  const deleteProject = (id) => {
    setProjects(
      projects.filter(
        (project) =>
          project.id !== id
      )
    );
  };

  return (
    <div className="projects-section">
      <h2>Projects</h2>

      <button onClick={addProject}>
        Add Project
      </button>

      {projects.map((project) => (
        <div
          key={project.id}
          className="project-card"
        >
          <input
            type="text"
            placeholder="Project Name"
            value={project.projectName}
            onChange={(e) =>
              handleChange(
                project.id,
                "projectName",
                e.target.value
              )
            }
          />

          <textarea
            placeholder="Description"
            value={project.description}
            onChange={(e) =>
              handleChange(
                project.id,
                "description",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Technologies"
            value={project.technologies}
            onChange={(e) =>
              handleChange(
                project.id,
                "technologies",
                e.target.value
              )
            }
          />

          <input
            type="url"
            placeholder="GitHub Link"
            value={project.githubLink}
            onChange={(e) =>
              handleChange(
                project.id,
                "githubLink",
                e.target.value
              )
            }
          />

          <input
            type="url"
            placeholder="Live Demo Link"
            value={project.liveDemoLink}
            onChange={(e) =>
              handleChange(
                project.id,
                "liveDemoLink",
                e.target.value
              )
            }
          />

          <button
            onClick={() =>
              deleteProject(project.id)
            }
          >
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Project;