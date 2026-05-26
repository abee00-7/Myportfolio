import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiGooglecloud,
} from "react-icons/si";

function Skills() {
  return (
    <section className="skills" id="skills">

      <h1 className="skills-title">
        My Skills
      </h1>

      <div className="skills-container">

        <div className="skill-card">
          <FaHtml5 className="skill-icon" />
          <h2>HTML5</h2>
        </div>

        <div className="skill-card">
          <FaCss3Alt className="skill-icon" />
          <h2>CSS3</h2>
        </div>

        <div className="skill-card">
          <SiJavascript className="skill-icon" />
          <h2>JavaScript</h2>
        </div>

        <div className="skill-card">
          <FaReact className="skill-icon" />
          <h2>React</h2>
        </div>

        <div className="skill-card">
          <FaNodeJs className="skill-icon" />
          <h2>Node.js</h2>
        </div>

        <div className="skill-card">
          <SiExpress className="skill-icon" />
          <h2>Express.js</h2>
        </div>

        <div className="skill-card">
          <SiMongodb className="skill-icon" />
          <h2>MongoDB</h2>
        </div>

        <div className="skill-card">
          <SiGooglecloud className="skill-icon" />
          <h2>Google Cloud</h2>
        </div>

        <div className="skill-card">
          <FaGitAlt className="skill-icon" />
          <h2>Git & GitHub</h2>
        </div>

      </div>

    </section>
  );
}

export default Skills;