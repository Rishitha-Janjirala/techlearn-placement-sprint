import "./About.css";

import {
  FaGraduationCap,
  FaUserTie,
  FaLaptopCode,
} from "react-icons/fa";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-header text-center">
          <span className="about-tag">
            About Placement Sprint
          </span>

          <h2 className="about-title">
            Accelerate Your Placement Preparation
          </h2>

          <p className="about-description">
            TechLearn Placement Sprint is an intensive placement
            preparation program designed to help students master
            Data Structures & Algorithms, Aptitude, SQL, Core
            Computer Science subjects, and interview skills through
            structured learning and hands-on practice.
          </p>
        </div>

        <div className="about-cards-grid">
          <div className="about-card">
            <div className="about-card-icon">
              <FaGraduationCap />
            </div>
            <h5>Industry Curriculum</h5>
            <p>
              Learn concepts aligned with real placement drives and industry standards.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <FaUserTie />
            </div>
            <h5>Expert Mentors</h5>
            <p>
              Get guidance from experienced software engineers working at top companies.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <FaLaptopCode />
            </div>
            <h5>Hands-on Practice</h5>
            <p>
              Practice coding and interview questions with real-world scenarios daily.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;