import "./Hero.css";
import heroImage from "../../assets/images/hero.png"; // Change to your image name

import {
  FaArrowRight,
  FaUsers,
  FaCode,
  FaCheckCircle,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6 hero-content">

            <span className="hero-badge">
              🚀 Placement Sprint 2026
            </span>

            <h1 className="hero-title">
              Crack Your Dream
              <span> Placement </span>
              with Confidence
            </h1>

            <p className="hero-description">
              Master DSA, Aptitude, SQL, Core CS, Mock Interviews and
              Daily Challenges through TechLearn's industry-focused
              Placement Sprint and land your dream software job.
            </p>

            <div className="hero-buttons">

              <button className="btn btn-primary hero-btn">
                Get Started
                <FaArrowRight className="ms-2" />
              </button>

              <button className="btn btn-outline-primary hero-btn-outline">
                Learn More
              </button>

            </div>

            <div className="hero-students">

              <div className="avatars">
                <img
                  src="https://i.pravatar.cc/40?img=1"
                  alt=""
                />
                <img
                  src="https://i.pravatar.cc/40?img=2"
                  alt=""
                />
                <img
                  src="https://i.pravatar.cc/40?img=3"
                  alt=""
                />
              </div>

              <p>
                <strong>5000+</strong> students preparing with TechLearn
              </p>

            </div>

          </div>

          {/* Right Image */}

          <div className="col-lg-6 hero-image">

            <img src={heroImage} alt="Hero" />

            <div className="floating-card card1">
              <FaUsers />
              <div>
                <h5>5000+</h5>
                <span>Students</span>
              </div>
            </div>

            <div className="floating-card card2">
              <FaCode />
              <div>
                <h5>200+</h5>
                <span>Problems</span>
              </div>
            </div>

            <div className="floating-card card3">
              <FaCheckCircle />
              <div>
                <h5>95%</h5>
                <span>Success</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;