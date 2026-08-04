import { useState, useEffect } from "react";
import "./Testimonials.css";
import testimonials from "../../data/testinomials";
import Testimonialcard from "./Testimonialcard";

function Testimonials() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScroll((prevScroll) => (prevScroll + 1) % (testimonials.length * 100));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">TESTIMONIALS</span>
          <h2 className="section-title">What Our Students Say</h2>
          <p className="section-description">
            Join thousands of students who have successfully landed their dream
            jobs through our Placement Sprint program.
          </p>
        </div>

        <div className="testimonials-scroll-container">
          <div 
            className="testimonials-scroll-wrapper"
            style={{
              transform: `translateX(calc(-${scroll}% / ${testimonials.length}))`,
              transition: 'transform 0.1s linear'
            }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-scroll-item">
                <Testimonialcard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
