import React from "react";
import FuzzyText from "../FuzzyText/FuzzyText";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-simple">

        {/* Left Section */}
        <div className="footer-left">
  <h2>Get Ready</h2>
  <p>Start your journey to success &rarr;</p>
</div>

        {/* Right Section */}
        <div className="footer-right">

          <FuzzyText
            baseIntensity={0.15}
            hoverIntensity={0.4}
            enableHover
            fontSize="clamp(2rem,6vw,3.8rem)"
            fontWeight={900}
            color="#ffffff"
          >
            Learn
          </FuzzyText>

          <FuzzyText
            baseIntensity={0.15}
            hoverIntensity={0.4}
            enableHover
            fontSize="clamp(2rem,6vw,3.8rem)"
            fontWeight={900}
            color="#ffffff"
          >
            Practice
          </FuzzyText>

          <FuzzyText
            baseIntensity={0.15}
            hoverIntensity={0.4}
            enableHover
            fontSize="clamp(2rem,6vw,3.8rem)"
            fontWeight={900}
            color="#ffffff"
          >
            Excel
          </FuzzyText>

        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 TechLearn. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;