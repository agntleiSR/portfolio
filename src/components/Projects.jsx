import { useState } from "react";
import "../css/projects.css";

import billingImg from "../assets/images/billing-system.png";
import commissionImg from "../assets/images/commission-system.png";
import imageProcessingImg from "../assets/images/image-processing.png";
import brightHorizonsImg from "../assets/images/bright-horizons.png";

const projects = [
  {
    title: "Billing System",
    image: billingImg,
    role: "Desktop Application Developer",
    technologies: ["VB.NET", "SQL Server"],
    features: [
      "Billing Statement Generation",
      "Client Management",
      "Commission Tracking",
      "PDF Report Generation",
    ],
    description:
      "Developed a desktop billing system for Bewiser Philippines using VB.NET and SQL Server. The application automates billing statement creation, manages client and policy information, calculates premiums and VAT, tracks commissions, and generates printable PDF reports to improve operational efficiency.",
  },

  {
    title: "Commission System",
    image: commissionImg,
    role: "Desktop Application Developer",
    technologies: ["VB.NET", "SQL Server"],
    features: [
      "Commission Calculation",
      "Agent Management",
      "Reports",
      "Bonus Tracking",
    ],
    description:
      "Developed a commission tracking system for Bewiser Philippines using VB.NET and SQL Server. The application manages agent commissions, calculates performance-based bonuses, and generates detailed reports for management review.",
  },

  {
    title: "From Image to Vector",
    image: imageProcessingImg,
    role: "Python Developer",
    technologies: ["Python", "OpenCV", "Tkinter", "Pillow", "ReportLab"],
    features: [
      "Image Upload",
      "Camera Capture",
      "Image Tracing",
      "PDF Export",
    ],
    description:
      "A Python desktop application that converts uploaded or captured images into vector-like outlines using OpenCV image processing. The application supports tracing, previewing, and exporting the results as PDF documents.",
  },

  {
    title: "Bright Horizons Website",
    image: brightHorizonsImg,
    role: "Backend & Database Developer",
    technologies: [
      "React",
      "Firebase",
      "Firestore",
      "JavaScript",
    ],
    features: [
      "Authentication",
      "Database Integration",
      "Responsive Website",
      "Admin Dashboard",
    ],
    description:
      "A group-developed educational website where I handled the backend development and Firebase database integration.",
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects" id="projects">

      <span>MY WORK</span>

      <h2>Featured Projects</h2>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <button onClick={() => setSelectedProject(project)}>
              View Project
            </button>

          </div>

        ))}

      </div>

      {selectedProject && (

        <div
          className="modal-overlay"
          onClick={() => setSelectedProject(null)}
        >

          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
            />

            <h2>{selectedProject.title}</h2>

            <h4>Role</h4>

            <p>{selectedProject.role}</p>

            <h4>Technologies</h4>

            <div className="tags">

              {selectedProject.technologies.map((tech, index) => (
                <span key={index}>{tech}</span>
              ))}

            </div>

            <h4>Key Features</h4>

            <ul>

              {selectedProject.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}

            </ul>

            <h4>Description</h4>

            <p>{selectedProject.description}</p>

            <button
              className="close-btn"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </section>
  );
}

export default Projects;