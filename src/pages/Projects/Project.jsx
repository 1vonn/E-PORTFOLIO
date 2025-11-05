import "./Project.css";
import { FaCodeBranch, FaExternalLinkAlt } from "react-icons/fa";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

import makeclean from "../../assets/make clean.png";
import furniture from "../../assets/furniture.png";
import rpc from "../../assets/RPC-Game.png";
import githubFinder from "../../assets/Github-finder.png";
import zaphTour from "../../assets/Zaph-tour.png";
import quotesGenerator from "../../assets/Quotes generator.png";

const Projects = () => {
  return (
    <section className="projects-page">
      <h2>Featured Projects</h2>

      <div className="projects-container">
        {/* Make Clean Project (FEATURED)  */}
        <div className="project-card featured">
          <Zoom>
            <img
              src={makeclean}
              alt="Make Clean Project"
              className="project-image"
            />
          </Zoom>
          <div className="project-content">
            <h3>Make Clean</h3>
            <p className="project-overview">
              A responsive web app built with the PERN stack that connects users
              to cleaning service providers. Includes service booking, order
              management, and a smooth user experience using React and Zustand.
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

        {/*  George Furniture Project === */}
        <div className="project-card">
          <Zoom>
            <img
              src={furniture}
              alt="George Furniture Project"
              className="project-image"
            />
          </Zoom>
          <div className="project-content">
            <h3>George Furniture</h3>
            <p className="project-overview">
              A modern, responsive furniture website built with React.js that
              showcases product collections, categories, and detailed product
              views.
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

        {/*  GitHub Finder  */}
        <div className="project-card">
          <Zoom>
            <img
              src={githubFinder}
              alt="GitHub Finder Project"
              className="project-image"
            />
          </Zoom>
          <div className="project-content">
            <h3>GitHub Finder</h3>
            <p className="project-overview">
              A React-based web app that allows users to search for GitHub
              profiles and view detailed information using the GitHub API.
            </p>
            <div className="project-buttons">
              <a
                href="https://github.com/1vonn/Github-Finder"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaCodeBranch /> View Code
              </a>
              <a
                href="https://finder-github.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaExternalLinkAlt /> View Live
              </a>
            </div>
          </div>
        </div>

        {/*  Zaph Tours  */}
        <div className="project-card">
          <Zoom>
            <img
              src={zaphTour}
              alt="Zaph Tours Project"
              className="project-image"
            />
          </Zoom>
          <div className="project-content">
            <h3>Zaph Tours</h3>
            <p className="project-overview">
              A clean and responsive travel website designed using React.js,
              offering travel packages, image galleries, and contact sections.
            </p>
            <div className="project-buttons">
              <a
                href="https://github.com/1vonn/Zaph-Tours.git"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaCodeBranch /> View Code
              </a>
              <a
                href="https://zaph-tours-alpha.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaExternalLinkAlt /> View Live
              </a>
            </div>
          </div>
        </div>

        {/*  Rock Paper Scissors Game  */}
        <div className="project-card">
          <Zoom>
            <img
              src={rpc}
              alt="Rock Paper Scissors Game"
              className="project-image"
            />
          </Zoom>
          <div className="project-content">
            <h3>Rock Paper Scissors Game</h3>
            <p className="project-overview">
              A simple and fun frontend game built with React.js where users
              compete against the computer with smooth animations and score
              tracking.
            </p>
            <div className="project-buttons">
              <a
                href="https://github.com/1vonn/game-of-rps.git"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaCodeBranch /> View Code
              </a>
              <a
                href="https://game-of-rps-tz5v.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaExternalLinkAlt /> View Live
              </a>
            </div>
          </div>
        </div>

        {/* Quotes Generator  */}
        <div className="project-card">
          <Zoom>
            <img
              src={quotesGenerator}
              alt="Quotes Generator"
              className="project-image"
            />
          </Zoom>
          <div className="project-content">
            <h3>Quotes Generator</h3>
            <p className="project-overview">
              A React app that displays random motivational quotes with a single
              click, featuring dynamic color transitions and clean UI design.
            </p>
            <div className="project-buttons">
              <a
                href="https://github.com/1vonn/quotes-app.git"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaCodeBranch /> View Code
              </a>
              <a
                href="https://quotes-app-sand.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn project-btn"
              >
                <FaExternalLinkAlt /> View Live
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
