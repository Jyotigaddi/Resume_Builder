import React from "react";

function ResumePreview({
  selectedTemplate = "template1",

  personalInfo = {},

  education = [],

  experience = [],

  skills = {
    frontend: [],
    backend: [],
    database: [],
    tools: [],
  },

  projects = [],

  certifications = [],
}) {
  return (
    <div
      id="resume"
      className={`resume-preview ${selectedTemplate}`}
    >
      {/* =========================
          PERSONAL INFORMATION
      ========================== */}
      <section className="resume-section personal-info">
        {personalInfo.photo && (
          <img
            src={personalInfo.photo}
            alt="Profile"
            className="profile-photo"
          />
        )}

        <h1>
          {personalInfo.fullName ||
            "Your Name"}
        </h1>

        {personalInfo.email && (
          <p>{personalInfo.email}</p>
        )}

        {personalInfo.phone && (
          <p>{personalInfo.phone}</p>
        )}

        {personalInfo.address && (
          <p>{personalInfo.address}</p>
        )}

        {personalInfo.linkedin && (
          <p>
            LinkedIn:
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              {personalInfo.linkedin}
            </a>
          </p>
        )}

        {personalInfo.github && (
          <p>
            GitHub:
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
            >
              {personalInfo.github}
            </a>
          </p>
        )}

        {personalInfo.summary && (
          <>
            <h2>
              Professional Summary
            </h2>

            <p>
              {personalInfo.summary}
            </p>
          </>
        )}
      </section>

      {/* =========================
          EDUCATION
      ========================== */}
      {education.length > 0 && (
        <section className="resume-section">
          <h2>Education</h2>

          {education.map((edu) => (
            <div
              key={edu.id}
              className="resume-card"
            >
              <h3>{edu.degree}</h3>

              <p>
                {
                  edu.institutionName
                }
              </p>

              <p>
                {edu.branch}
              </p>

              <p>
                {edu.startDate} -{" "}
                {edu.endDate}
              </p>

              <p>
                CGPA/Percentage:
                {edu.cgpa}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* =========================
          EXPERIENCE
      ========================== */}
      {experience.length > 0 && (
        <section className="resume-section">
          <h2>
            Work Experience
          </h2>

          {experience.map((exp) => (
            <div
              key={exp.id}
              className="resume-card"
            >
              <h3>
                {exp.designation}
              </h3>

              <p>
                {
                  exp.companyName
                }
              </p>

              <p>
                {exp.startDate} -{" "}
                {exp.endDate}
              </p>

              {exp.responsibilities && (
                <>
                  <strong>
                    Responsibilities
                  </strong>

                  <p>
                    {
                      exp.responsibilities
                    }
                  </p>
                </>
              )}

              {exp.achievements && (
                <>
                  <strong>
                    Achievements
                  </strong>

                  <p>
                    {
                      exp.achievements
                    }
                  </p>
                </>
              )}
            </div>
          ))}
        </section>
      )}

      {/* =========================
          SKILLS
      ========================== */}
      {(skills.frontend
        .length > 0 ||
        skills.backend.length >
          0 ||
        skills.database.length >
          0 ||
        skills.tools.length >
          0) && (
        <section className="resume-section">
          <h2>Skills</h2>

          {skills.frontend
            .length > 0 && (
            <p>
              <strong>
                Frontend:
              </strong>{" "}
              {skills.frontend.join(
                ", "
              )}
            </p>
          )}

          {skills.backend.length >
            0 && (
            <p>
              <strong>
                Backend:
              </strong>{" "}
              {skills.backend.join(
                ", "
              )}
            </p>
          )}

          {skills.database
            .length > 0 && (
            <p>
              <strong>
                Database:
              </strong>{" "}
              {skills.database.join(
                ", "
              )}
            </p>
          )}

          {skills.tools.length >
            0 && (
            <p>
              <strong>
                Tools &
                Technologies:
              </strong>{" "}
              {skills.tools.join(
                ", "
              )}
            </p>
          )}
        </section>
      )}

      {/* =========================
          PROJECTS
      ========================== */}
      {projects.length > 0 && (
        <section className="resume-section">
          <h2>Projects</h2>

          {projects.map(
            (project) => (
              <div
                key={project.id}
                className="resume-card"
              >
                <h3>
                  {
                    project.projectName
                  }
                </h3>

                <p>
                  {
                    project.description
                  }
                </p>

                <p>
                  <strong>
                    Technologies:
                  </strong>{" "}
                  {
                    project.technologies
                  }
                </p>

                {project.githubLink && (
                  <p>
                    <a
                      href={
                        project.githubLink
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                  </p>
                )}

                {project.liveDemoLink && (
                  <p>
                    <a
                      href={
                        project.liveDemoLink
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  </p>
                )}
              </div>
            )
          )}
        </section>
      )}

      {/* =========================
          CERTIFICATIONS
      ========================== */}
      {certifications.length >
        0 && (
        <section className="resume-section">
          <h2>
            Certifications
          </h2>

          {certifications.map(
            (cert) => (
              <div
                key={cert.id}
                className="resume-card"
              >
                <h3>
                  {cert.name}
                </h3>

                <p>
                  {
                    cert.organization
                  }
                </p>

                <p>
                  {
                    cert.issueDate
                  }
                </p>

                {cert.credentialUrl && (
                  <a
                    href={
                      cert.credentialUrl
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    View
                    Credential
                  </a>
                )}
              </div>
            )
          )}
        </section>
      )}
    </div>
  );
}

export default ResumePreview;