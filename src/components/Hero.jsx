import "../css/hero.css";
import heroImage from "../assets/images/hero-image.jpg";

function Hero() {

  const scrollToProjects = () => {
    document.getElementById("projects").scrollIntoView({
      behavior: "smooth",
    });
  };

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/Starosa_CV.pdf";
    link.download = "Starosa_CV.pdf";
    link.click();
  };

  return (
    <section className="hero" id="home">

      {/* Left Side */}
      <div className="hero-content">

        <p className="subtitle">
          COMPUTER ENGINEER
        </p>

        <h1>
          Hi, I'm <br />
          <span>Leimrei P. Sta.Rosa</span>
        </h1>

        <p className="description">
          A passionate Computer Engineering graduate specializing in
          software development, modern web applications, and user-focused
          digital experiences. I enjoy transforming ideas into responsive,
          high-quality software solutions.
        </p>

        <div className="hero-buttons">

          <button
            className="primary"
            onClick={scrollToProjects}
          >
            View Projects
          </button>

          <button
            className="secondary"
            onClick={downloadCV}
          >
            Download CV
          </button>

        </div>

      </div>

      {/* Right Side */}
      <div className="hero-image">

        <div className="image-glow"></div>

        <img
          src={heroImage}
          alt="Programming Workspace"
        />

      </div>

    </section>
  );
}

export default Hero;