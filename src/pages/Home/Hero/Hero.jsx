import "./Hero.css";
import profilePic from "../../../assets/profile.jpg";
import { FaEnvelope, FaFolderOpen, FaFileAlt } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-main">
        {/* Left side - Text */}
        <div className="hero-text">
          <h3>Hello 👋</h3>
          <h2>I'm <span className="highlight">Evyonn</span></h2>
          <h2>A Full Stack Software Developer</h2>

          {/* Buttons */}
          <div className="hero-buttons">
            <a href="#contact" className="btn primary">
              <FaEnvelope /> Get in Touch
            </a>
            <a href="#projects" className="btn secondary">
              <FaFolderOpen /> View Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              <FaFileAlt /> View Resume
            </a>
          </div>
        </div>

        {/* Right side - Image */}
        <div className="hero-image">
          <img src={profilePic} alt="Evyonn profile" />
        </div>
      </div>

      {/* Below - Paragraph */}
      <div className="hero-description">
        <p>I design and build digital experiences that connect creativity with code.</p>
      </div>
    </section>
  );
};

export default Hero;
