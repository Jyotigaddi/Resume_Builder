function Education({ education, setEducation }) {
  const addEducation = () => {
    setEducation([
      ...education,
      {
        id: Date.now(),
        institution: "",
        degree: "",
        branch: "",
        startDate: "",
        endDate: "",
        cgpa: "",
      },
    ]);
  };

  const handleChange = (id, field, value) => {
    setEducation(
      education.map((edu) =>
        edu.id === id
          ? { ...edu, [field]: value }
          : edu
      )
    );
  };

  const deleteEducation = (id) => {
    setEducation(
      education.filter((edu) => edu.id !== id)
    );
  };

  return (
    <div className="section-card">
      <h2>Education</h2>

      <button onClick={addEducation}>
        Add Education
      </button>

      {education.map((edu) => (
        <div key={edu.id} className="education-card">

          <input
            type="text"
            placeholder="Institution Name"
            value={edu.institution}
            onChange={(e) =>
              handleChange(
                edu.id,
                "institution",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Degree"
            value={edu.degree}
            onChange={(e) =>
              handleChange(
                edu.id,
                "degree",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Branch"
            value={edu.branch}
            onChange={(e) =>
              handleChange(
                edu.id,
                "branch",
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={edu.startDate}
            onChange={(e) =>
              handleChange(
                edu.id,
                "startDate",
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={edu.endDate}
            onChange={(e) =>
              handleChange(
                edu.id,
                "endDate",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="CGPA"
            value={edu.cgpa}
            onChange={(e) =>
              handleChange(
                edu.id,
                "cgpa",
                e.target.value
              )
            }
          />

          <button
            onClick={() =>
              deleteEducation(edu.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Education;