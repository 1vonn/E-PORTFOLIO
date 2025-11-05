import { FaCodeBranch, FaExternalLinkAlt } from "react-icons/fa";
import { SiAngular, SiTypescript } from "react-icons/si";
import './FeaturedProjects.css';
import furniture from "../../../assets/furniture.png"
import makeclean from "../../../assets/make clean.png";
import { Link } from "react-router-dom";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">✨ Featured Projects</h2>

      <div className="projects-container">
        {/* === Make Clean Project === */}
        <div className="project-card">
          <img src={makeclean} alt="Make Clean Project" className="project-image" />
          <div className="project-content">
            <h3>Make Clean</h3>
            <p className="project-overview">
              A responsive web app built with the PERN stack that connects users to
              cleaning service providers. Includes service booking, order management,
              and a smooth user experience using React and Zustand.
            </p>
            <ul className="project-features">
              <li>✅ JWT Authentication</li>
              <li>✅ Role-Based Access Control</li>
              <li>✅ RESTful API Integration</li>
              <li>✅ Data Validation & Security</li>
            </ul>
            <div className="project-buttons">
              <a
                href="https://github.com/1vonn/make-clean"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaCodeBranch /> View Code
              </a>
            </div>
          </div>
        </div>

        {/* === George Furniture Project === */}
        <div className="project-card">
          <img src={furniture} alt="George Furniture Project" className="project-image" />
          <div className="project-content">
            <h3>George Furniture</h3>
            <p className="project-overview">
              A modern, responsive furniture website built with React.js that showcases
              product collections, categories, and detailed product views.
            </p>
            <div className="project-buttons">
              <a
                href="https://github.com/1vonn/george-furniture"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaCodeBranch /> View Code
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* === Technologies I'm Exploring === */}
      <div className="exploring-section">
        <h3>🌱 Technologies I’m Exploring</h3>
        <div className="exploring-icons">
          <div className="explore-item">
            <SiAngular size={32} color="#DD0031" title="Angular" />
            <span>Angular</span>
          </div>
          <div className="explore-item">
            <SiTypescript size={32} color="#007ACC" title="TypeScript" />
            <span>TypeScript</span>
          </div>
        </div>
        <p>
          I’m currently learning Angular and TypeScript to expand my full-stack development skills
          and explore scalable frontend architecture.
        </p>
      </div>

      {/* === View More Projects Button === */}
      <div className="view-more">
        <Link to="/Projects" className="btn">View More Projects <FaExternalLinkAlt /></Link>
      </div>
    </section>
  );
}

export default Projects;
