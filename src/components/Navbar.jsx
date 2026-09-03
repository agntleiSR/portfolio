import "../css/navbar.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Leimrei P. Sta.Rosa
      </div>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#skills">Skills</a>
        </li>

        <li>
          <a href="#projects">Projects</a>
        </li>

        <li>
          <a href="#creative">Creative</a>
        </li>

        <li>
          <a href="#resume">Resume</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <div className="socials">
        <a
          href="mailto:agntlei06@gmail.com"
          aria-label="Email"
        >
          <FaEnvelope />
        </a>

        <a
          href="https://github.com/agntleiSR"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/leimrei-sta-rosa-489947367/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;