import "./Cta.css";
import { FaArrowRight, FaRocket } from "react-icons/fa";

function CTA() {
  return (
    <section className="cta-section" id="cta">

      <div className="container">

        <div className="cta-card">

          <div className="cta-left">

            <div className="rocket-circle">
              <FaRocket />
            </div>

            <div>

              <h2>Ready to Start Your Placement Journey?</h2>

              <p>
                Join thousands of students and take the first step
                toward your dream software career.
              </p>

            </div>

          </div>

          <div className="cta-right">

            <button className="cta-btn">
              Get Started Now
              <FaArrowRight />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CTA;
