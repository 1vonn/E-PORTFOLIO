import './Contact.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact-page">
      <h2>Let's Connect</h2>
      <p className="contact-intro">
        I’m always open to discussing new projects, ideas, or opportunities to collaborate.
      </p>

      <div className="contact-container">
        {/* === Contact Info Card === */}
        <div className="contact-card">
          <h3>Contact Information</h3>
          <div className="contact-item">
            <FaEnvelope className="contact-icon" />
            <a href="mailto:evyonnmwangi@gmail.com">evyonnmwangi@gmail.com</a>
          </div>

          <div className="contact-item">
            <FaPhoneAlt className="contact-icon" />
            <span>+254 798 778 928</span>
          </div>
        </div>

        {/* === Social Links Card === */}
        <div className="contact-card">
          <h3>Connect With Me</h3>
          <div className="social-links">
            <a
              href="https://github.com/1vonn"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <FaGithub /> GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/evyonnmwangi/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
