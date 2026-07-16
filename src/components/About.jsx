import "../css/about.css";
import profile from "../assets/images/profile.jpg";
import {
  FaLaptopCode,
  FaUsers,
  FaBookOpen,
  FaRocket,
  FaHandshake,
  FaLightbulb,
} from "react-icons/fa";
function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <div className="image-card">
          <img
             src={profile}
            alt="Leimrei P. Sta.Rosa"
          />
        </div>
      </div>

      <div className="about-content">

        <span>ABOUT ME</span>

        <h2>Who I Am</h2>

        <p>
          I'm a Computer Engineering graduate passionate about
          software development, web applications, and creating
          modern digital experiences.

          I enjoy solving problems through code and continuously
          learning new technologies.
        </p>

       <div className="about-cards">

  <div className="card">
    <FaLaptopCode />
    <h3>Computer Engineering</h3>
    <p>Bulacan State University Graduate</p>
  </div>

  <div className="card">
    <FaUsers />
    <h3>Leadership Skills</h3>
    <p>Experienced in leading and collaborating within team projects.</p>
  </div>

  <div className="card">
    <FaBookOpen />
    <h3>Willing to Learn</h3>
    <p>Open to learning new technologies and continuously improving my skills.</p>
  </div>

  <div className="card">
    <FaRocket />
    <h3>Fast Learner</h3>
    <p>Quickly adapts to new tools, frameworks, and development environments.</p>
  </div>

  <div className="card">
    <FaHandshake />
    <h3>Team Player</h3>
    <p>Works effectively with diverse teams to achieve project goals.</p>
  </div>

  <div className="card">
    <FaLightbulb />
    <h3>Problem Solving</h3>
    <p>Analyzes challenges and develops practical software solutions.</p>
  </div>

</div>
      </div>

    </section>
  );
}

export default About;