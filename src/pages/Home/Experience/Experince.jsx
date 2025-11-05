import './Experience.css';
import { FaBriefcase, FaGraduationCap, FaCalendarAlt } from "react-icons/fa";

function ExperienceEducation() {
  return (
    <section className="experience-section" id="experience">
      <h2 className="experience-title">💼 Experience & Education</h2>

      <div className="experience-container">
        
        <div className="experience-card">
          <div className="experience-header">
            <FaBriefcase className="experience-icon" />
            <div>
              <h3>Web Development Intern – Teach2Give</h3>
              <p className="duration">
                <FaCalendarAlt /> May 2024 – August 2024
              </p>
            </div>
          </div>

          <ul className="experience-details">
            <li>Developed responsive web applications using React.js and JavaScript.</li>
            <li>Collaborated with backend developers to integrate RESTful APIs for data exchange.</li>
            <li>Improved UI/UX through Figma design reviews and user feedback.</li>
            <li>Used Git and GitHub for version control and team collaboration.</li>
            <li>Assisted in debugging and optimizing frontend components for better performance.</li>
          </ul>
        </div>

        
        <div className="experience-card">
          <div className="experience-header">
            <FaGraduationCap className="experience-icon" />
            <div>
              <h3>Bachelor of Science in Information Technology</h3>
              <p className="duration">
                <FaCalendarAlt /> Murang’a University of Technology (2021 – August 2025)
              </p>
            </div>
          </div>

          <ul className="experience-details">
            <li>Major: Information Technology</li>
            <li>
              <strong>Certificates:</strong> Teach2Give (Software Development), Cisco (Data Science), STATA/SPSS
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ExperienceEducation;
