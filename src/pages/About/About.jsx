import React from "react";
import { FaLaptopCode, FaUniversity, FaBriefcase } from "react-icons/fa";
import { MdWorkOutline } from "react-icons/md";
import './About.css';
import ProfilePic from "../../../src/assets/profile.jpg"

function About() {
  return (
    <div className="about-page">
     
      <section className="about-card about-intro">
        <div className="about-image">
          <img src={ProfilePic} alt="Yvonne Mwangi" />
          <div className="about-info">
            <h2>Evyonn Mwangi</h2>
            <p className="role">Full Stack Web Developer</p>
          </div>
        </div>

        <div className="about-text">
          <h2><FaLaptopCode className="icon" /> About Me</h2>
          <p className="intro">
            Hi, I'm <span className="highlight">Yvonne Mwangi</span>, a passionate{" "}
            <b>Full Stack Web Developer</b> who loves creating modern, responsive,
            and user-friendly web applications. I specialize in{" "}
            <b>React.js, Angular, and TypeScript</b> for the frontend, and{" "}
            <b>Node.js, Express.js, and PostgreSQL</b> on the backend.
          </p>

          <p>
            I hold a <b>BSc. in Information Technology</b> from{" "}
            <b>Murang’a University of Technology</b>, where I gained a strong
            foundation in software development, UI/UX design, and database systems.
            My internship at <b>Teach2Give</b> helped me refine my skills in
            frontend development, API integration, and team collaboration using
            Git and GitHub.
          </p>

          <p>
            I'm passionate about building clean, scalable, and efficient digital
            solutions while continually learning new technologies to grow as a
            developer and problem-solver.
          </p>
        </div>
      </section>

      {/* EXPERIENCE SECTION  */}
      <section className="about-card">
        <h3><MdWorkOutline className="icon" /> Experience</h3>
        <div className="experience-item">
          <h4><FaBriefcase className="icon-sm" /> Web Development Intern - TEACH2GIVE</h4>
          <p className="date">May 2024 - August 2024</p>
          <ul>
            <li>Developed responsive web applications using React.js and JavaScript.</li>
            <li>Collaborated with backend developers to integrate RESTful APIs.</li>
            <li>Improved UI and user flow through Figma design reviews.</li>
            <li>Used Git and GitHub for version control and collaboration.</li>
            <li>Debugged and optimized frontend components for better performance.</li>
          </ul>
        </div>
      </section>

      {/* EDUCATION SECTION  */}
      <section className="about-card">
        <h3><FaUniversity className="icon" /> Education</h3>
        <p>
          <b>Bachelor of Science in Information Technology</b> — Murang’a
          University of Technology (2021 - August 2025)
        </p>
        <p>
          <b>Certificates:</b> Teach2Give (Software Development), Cisco (Data Science), STATA, SPSS
        </p>
      </section>
    </div>
  );
}

export default About;
