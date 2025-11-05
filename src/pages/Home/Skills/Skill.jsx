import { 
  FaTools, 
  FaReact, 
  FaNodeJs, 
  FaDatabase, 
  FaFigma, 
  FaGithub, 
  FaGitAlt 
} from "react-icons/fa";
import './Skill.css';

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">
        <FaTools className="title-icon" /> Skills & Technologies
      </h2>

      <div className="skills-container">
        {/* === Frontend === */}
        <div className="skill-card">
          <h3>Frontend Development</h3>
          <div className="skill-icons">
            <FaReact title="React" />
            <i className="devicon-angularjs-plain colored" title="Angular"></i>
            <i className="devicon-typescript-plain colored" title="TypeScript"></i>
            <i className="devicon-html5-plain-wordmark colored" title="HTML5"></i>
            <i className="devicon-css3-plain-wordmark colored" title="CSS3"></i>
            <i className="devicon-javascript-plain colored" title="JavaScript"></i>
          </div>
          <p>
            Building modern, interactive interfaces with React, Angular, and TypeScript for smooth, responsive user experiences.
          </p>
        </div>

        {/* === Backend === */}
        <div className="skill-card">
          <h3>Backend Development</h3>
          <div className="skill-icons">
            <FaNodeJs title="Node.js" />
            <i className="devicon-express-original colored" title="Express.js"></i>
            <i className="devicon-prisma-original colored" title="Prisma"></i>
            <i className="devicon-php-plain colored" title="PHP"></i>
            <i className="devicon-postman-plain colored" title="REST APIs"></i>
          </div>
          <p>
            Creating robust server-side logic and APIs using Node.js, Express, Prisma, and PHP to support scalable web applications.
          </p>
        </div>

        {/* === Database === */}
        <div className="skill-card">
          <h3>Database Management</h3>
          <div className="skill-icons">
            <FaDatabase title="Database" />
            <i className="devicon-postgresql-plain colored" title="PostgreSQL"></i>
            <i className="devicon-mysql-plain-wordmark colored" title="MySQL"></i>
          </div>
          <p>
            Designing efficient database schemas and managing data using PostgreSQL and MySQL for consistency and performance.
          </p>
        </div>

        {/* === UI/UX === */}
        <div className="skill-card">
          <h3>UI / UX Design</h3>
          <div className="skill-icons">
            <FaFigma title="Figma" />
            <i className="devicon-canva-original colored" title="Canva"></i>
          </div>
          <p>
            Designing intuitive and visually appealing user interfaces with Figma and Canva for impactful digital experiences.
          </p>
        </div>

        {/* === Version Control === */}
        <div className="skill-card">
          <h3>Version Control</h3>
          <div className="skill-icons">
            <FaGitAlt title="Git" />
            <FaGithub title="GitHub" />
          </div>
          <p>
            Maintaining clean, collaborative codebases through Git and GitHub for version control and team workflow efficiency.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
