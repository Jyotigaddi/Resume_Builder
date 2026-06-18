function Experience({ experience, setExperience }) {

  const addExperience = () => {
    setExperience([
      ...experience,
      {
        id: Date.now(),
        companyName: "",
        designation: "",
        startDate: "",
        endDate: "",
        responsibilities: "",
        achievements: "",
      },
    ]);
  };

  const handleChange = (id, field, value) => {
    setExperience(
      experience.map((exp) =>
        exp.id === id
          ? { ...exp, [field]: value }
          : exp
      )
    );
  };

  const deleteExperience = (id) => {
    setExperience(
      experience.filter((exp) => exp.id !== id)
    );
  };

  return (
    <div className="experience-section">
      <h2>Work Experience</h2>

      <button onClick={addExperience}>
        Add Experience
      </button>

      {experience.map((exp) => (
        <div key={exp.id} className="experience-card">

          <input
            type="text"
            placeholder="Company Name"
            value={exp.companyName}
            onChange={(e) =>
              handleChange(
                exp.id,
                "companyName",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Designation"
            value={exp.designation}
            onChange={(e) =>
              handleChange(
                exp.id,
                "designation",
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={exp.startDate}
            onChange={(e) =>
              handleChange(
                exp.id,
                "startDate",
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={exp.endDate}
            onChange={(e) =>
              handleChange(
                exp.id,
                "endDate",
                e.target.value
              )
            }
          />

          <textarea
            placeholder="Responsibilities"
            value={exp.responsibilities}
            onChange={(e) =>
              handleChange(
                exp.id,
                "responsibilities",
                e.target.value
              )
            }
          />

          <textarea
            placeholder="Achievements"
            value={exp.achievements}
            onChange={(e) =>
              handleChange(
                exp.id,
                "achievements",
                e.target.value
              )
            }
          />

          <button
            onClick={() =>
              deleteExperience(exp.id)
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

export default Experience;