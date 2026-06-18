import { useState } from "react";

function Skills({ skills, setSkills }) {
  const [category, setCategory] = useState("frontend");
  const [skillInput, setSkillInput] = useState("");

  const addSkill = () => {
    if (!skillInput.trim()) return;

    setSkills({
      ...skills,
      [category]: [
        ...skills[category],
        skillInput,
      ],
    });

    setSkillInput("");
  };

  const removeSkill = (cat, index) => {
    setSkills({
      ...skills,
      [cat]: skills[cat].filter(
        (_, i) => i !== index
      ),
    });
  };

  return (
    <div>
      <h2>Skills</h2>

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="frontend">
          Frontend
        </option>

        <option value="backend">
          Backend
        </option>

        <option value="database">
          Database
        </option>

        <option value="tools">
          Tools
        </option>
      </select>

      <input
        type="text"
        placeholder="Enter Skill"
        value={skillInput}
        onChange={(e) =>
          setSkillInput(e.target.value)
        }
      />

      <button onClick={addSkill}>
        Add Skill
      </button>

      <hr />

      <h3>Frontend Skills</h3>
      {skills.frontend.map((skill, index) => (
        <div key={index}>
          {skill}
          <button
            onClick={() =>
              removeSkill("frontend", index)
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Backend Skills</h3>
      {skills.backend.map((skill, index) => (
        <div key={index}>
          {skill}
          <button
            onClick={() =>
              removeSkill("backend", index)
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Database Skills</h3>
      {skills.database.map((skill, index) => (
        <div key={index}>
          {skill}
          <button
            onClick={() =>
              removeSkill("database", index)
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Tools & Technologies</h3>
      {skills.tools.map((skill, index) => (
        <div key={index}>
          {skill}
          <button
            onClick={() =>
              removeSkill("tools", index)
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Skills;