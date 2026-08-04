function Testimonialcard({ testimonial }) {
  return (
    <div className="testimonial-card">
      <div className="quote-icon">&#8221;</div>
      <p className="testimonial-quote">{testimonial.quote}</p>

      <div className="testimonial-footer">
        <img src={testimonial.image} alt={testimonial.name} className="avatar" />

        <div className="testimonial-info">
          <h4 className="testimonial-name">{testimonial.name}</h4>
          <p className="testimonial-position">{testimonial.position}</p>
        </div>
      </div>

      <div className="testimonial-rating">
        {[...Array(testimonial.rating)].map((_, i) => (
          <span key={i} className="star">
            ★
          </span>
        ))}
      </div>
    </div>
  );
}

export default Testimonialcard;
