function Certifications({
  certifications,
  setCertifications,
}) {
  const addCertification = () => {
    setCertifications([
      ...certifications,
      {
        id: Date.now(),
        certificationName: "",
        organization: "",
        issueDate: "",
        credentialUrl: "",
      },
    ]);
  };

  const handleChange = (id, field, value) => {
    setCertifications(
      certifications.map((cert) =>
        cert.id === id
          ? { ...cert, [field]: value }
          : cert
      )
    );
  };

  const deleteCertification = (id) => {
    setCertifications(
      certifications.filter(
        (cert) => cert.id !== id
      )
    );
  };

  return (
    <div className="certifications-section">
      <h2>Certifications</h2>

      <button onClick={addCertification}>
        Add Certification
      </button>

      {certifications.map((cert) => (
        <div
          key={cert.id}
          className="certification-card"
        >
          <input
            type="text"
            placeholder="Certification Name"
            value={cert.certificationName}
            onChange={(e) =>
              handleChange(
                cert.id,
                "certificationName",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Organization"
            value={cert.organization}
            onChange={(e) =>
              handleChange(
                cert.id,
                "organization",
                e.target.value
              )
            }
          />

          <input
            type="date"
            value={cert.issueDate}
            onChange={(e) =>
              handleChange(
                cert.id,
                "issueDate",
                e.target.value
              )
            }
          />

          <input
            type="url"
            placeholder="Credential URL"
            value={cert.credentialUrl}
            onChange={(e) =>
              handleChange(
                cert.id,
                "credentialUrl",
                e.target.value
              )
            }
          />

          <button
            onClick={() =>
              deleteCertification(cert.id)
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

export default Certifications;