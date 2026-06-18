function PersonalInfo({ data, setData }) {
  return (
    <div>
      <h2>Personal Information</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={data.fullName}
        onChange={(e) =>
          setData({
            ...data,
            fullName: e.target.value,
          })
        }
      />

      <input
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) =>
          setData({
            ...data,
            email: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={data.phone}
        onChange={(e) =>
          setData({
            ...data,
            phone: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Address"
        value={data.address}
        onChange={(e) =>
          setData({
            ...data,
            address: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="LinkedIn Profile"
        value={data.linkedin}
        onChange={(e) =>
          setData({
            ...data,
            linkedin: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="GitHub Profile"
        value={data.github}
        onChange={(e) =>
          setData({
            ...data,
            github: e.target.value,
          })
        }
      />

      <textarea
        placeholder="Professional Summary"
        value={data.summary}
        onChange={(e) =>
          setData({
            ...data,
            summary: e.target.value,
          })
        }
      />
    </div>
  );
}

export default PersonalInfo;