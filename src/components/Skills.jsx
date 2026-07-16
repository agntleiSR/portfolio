import "../css/skills.css";
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaMicrochip,
  FaTools,
  FaDraftingCompass,
} from "react-icons/fa";

const categories = [
  {
    title: "Frontend",
    icon: <FaCode />,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Vite",
      "Responsive Design",
    ],
  },
  {
    title: "Programming",
    icon: <FaLaptopCode />,
    skills: [
      "VB.NET",
      "PHP",
      "Python",
      "Java",
      "C++",
    ],
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    skills: [
      "SQL Server",
      "MySQL",
      "Firebase",
      "REST API",
    ],
  },
  {
    title: "Embedded Systems",
    icon: <FaMicrochip />,
    skills: [
      "Arduino",
      "Raspberry Pi",
      "Embedded Systems",
      "Microcontroller Programming",
    ],
  },
  {
    title: "Engineering Tools",
    icon: <FaDraftingCompass />,
    skills: [
      "AutoCAD",
      "Cisco Packet Tracer",
      "Circuit Design",
      "PCB Design",
    ],
  },
];

const tools = [
  "Git",
  "GitHub",
  "Visual Studio Code",
  "Visual Studio",
  "Android Studio",
  "Microsoft Office",
  "Hardware Troubleshooting",
  "Software Troubleshooting",
];

function Skills() {
  return (
    <section className="skills" id="skills">

      <span className="section-subtitle">
        TECHNICAL SKILLS
      </span>

      <h2 className="section-title">
        What I Can Do
      </h2>

      <div className="skills-grid">

        {categories.map((category, index) => (
          <div className="skill-card" key={index}>

            <div className="skill-icon">
              {category.icon}
            </div>

            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill, i) => (
                <span key={i}>{skill}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

      <div className="tools-card">

        <div className="skill-icon">
          <FaTools />
        </div>

        <h3>Development Tools</h3>

        <div className="skill-list">
          {tools.map((tool, index) => (
            <span key={index}>{tool}</span>
          ))}
        </div>

      </div>

    </section>
  );
}

export default Skills;