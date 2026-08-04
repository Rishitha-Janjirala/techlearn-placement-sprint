import "./Navbar.css";
import { FaGraduationCap } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
      <div className="container">

        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <FaGraduationCap className="logo-icon" />
          <span className="logo-text">TechLearn</span>
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <a className="nav-link active" href="#hero">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#highlights">
                Features
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#testimonials">
                Testimonials
              </a>
            </li>

            

          </ul>

          <a href="#cta" className="btn custom-btn">
            Get Started
          </a>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;