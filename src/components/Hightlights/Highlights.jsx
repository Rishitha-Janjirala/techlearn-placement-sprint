import "./Highlights.css";
import {
  FaCode,
  FaBrain,
  FaDatabase,
  FaUserTie,
  FaCalendarCheck,
  FaChartLine,
  FaArrowRight,
  FaBookOpen,
  FaBullseye,
  FaBriefcase,
  FaClipboardCheck,
  FaRocket,
} from "react-icons/fa";

function Highlights() {
  return (
    <section className="journey-section" id="highlights">

      <div className="container">

        <span className="journey-badge">
          ✨ Program Journey
        </span>

        <h2 className="journey-title">
          Your Path to Placement Success
        </h2>

        <p className="journey-subtitle">
          A structured sprint designed to take you from learning to
          landing your dream software job.
        </p>

        {/* Timeline */}

        <div className="timeline">

          {/* Stage 1 */}

          <div className="stage">

            <div className="stage-top">
              <p className="phase">FOUNDATION PHASE</p>
              <span>1 Week</span>
            </div>

            <div className="card">
              <div className="icon blue">
                <FaCode />
              </div>

              <h4>DSA Preparation</h4>

              <p>
                Master coding patterns and interview-focused problems.
              </p>

              <FaArrowRight className="arrow"/>
            </div>

            <div className="feature-list">

              <div className="feature">
                <FaBullseye />
                <div>
                  <h6>Goal Setting</h6>
                  <p>Create your placement roadmap.</p>
                </div>
              </div>

              <div className="feature">
                <FaBookOpen />
                <div>
                  <h6>DSA Foundation</h6>
                  <p>Arrays, Strings, Linked Lists.</p>
                </div>
              </div>

            </div>

          </div>

          {/* Stage 2 */}

          <div className="stage">

            <div className="stage-top">
              <p className="phase">CORE SKILLS</p>
              <span>1-2 Weeks</span>
            </div>

            <div className="card">

              <div className="icon green">
                <FaDatabase />
              </div>

              <h4>SQL & Core CS</h4>

              <p>
                Learn SQL, DBMS, OS, CN and OOP concepts.
              </p>

              <FaArrowRight className="arrow"/>

            </div>

            <div className="feature-list">

              <div className="feature">
                <FaBrain />
                <div>
                  <h6>Aptitude Training</h6>
                  <p>Logical & quantitative reasoning.</p>
                </div>
              </div>

              <div className="feature">
                <FaUserTie />
                <div>
                  <h6>Mock Interviews</h6>
                  <p>Technical & HR interview practice.</p>
                </div>
              </div>

            </div>

          </div>

          {/* Stage 3 */}

          <div className="stage">

            <div className="stage-top">
              <p className="phase">PLACEMENT READY</p>
              <span>Ongoing</span>
            </div>

            <div className="card">

              <div className="icon orange">
                <FaRocket />
              </div>

              <h4>Get Placed</h4>

              <p>
                Crack interviews and secure your dream offer.
              </p>

            </div>

            <div className="feature-list">

              <div className="feature">
                <FaCalendarCheck />
                <div>
                  <h6>Daily Challenges</h6>
                  <p>Daily coding assignments.</p>
                </div>
              </div>

              <div className="feature">
                <FaChartLine />
                <div>
                  <h6>Progress Tracking</h6>
                  <p>Performance reports & analytics.</p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Highlights;