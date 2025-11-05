import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import './Footer.css';

function Footer() {
  return (
    <footer>
      <div className="footer-container">
      
        <div className="footer-section connect">
          <h3>Connect</h3>
          <div className="social-icons">
            <a
              href="https://github.com/1vonn"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/yvonne-mwangi-b82072298/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>

            <a
              href="mailto:mwangievyonn@gmail.com"
              title="Email"
            >
              <FaEnvelope size={24} />
            </a>
          </div>
        </div>

      
        <div className="footer-section quick-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
            <li><Link to="/Projects">Projects</Link></li>
            <li><Link to="/Contact">Contact</Link></li>
          </ul>
        </div>
      </div>

  
      <div className="footer-bottom">
        <p>© 2025 Evyonn Mwangi. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
