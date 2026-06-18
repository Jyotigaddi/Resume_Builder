import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Resume Builder</h2>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#personal">Personal Info</a>
        </li>

        <li>
          <a href="#education">Education</a>
        </li>

        <li>
          <a href="#experience">Experience</a>
        </li>

        <li>
          <a href="#skills">Skills</a>
        </li>

        <li>
          <a href="#projects">Projects</a>
        </li>

        <li>
          <a href="#certifications">Certifications</a>
        </li>

        <li>
          <a href="#preview">Preview</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;