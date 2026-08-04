import TextLoop from '../TextLoop/TextLoop';
import './TextLoopSection.css';

function TextLoopSection() {
  return (
    <section className="text-loop-section">
      <div className="container">
        <div className="text-loop-wrapper">
          <TextLoop
            text="TechLearn ✦ Placement Sprint"
            shape="wave"
            speed={80}
            direction="forward"
            separator="✦"
            curviness={80}
            fontSize={48}
            fontWeight={800}
            letterSpacing={2}
            uppercase
            color="#2563eb"
            ribbon
            ribbonColor="#e0e7ff"
            ribbonWidth={60}
            pauseOnHover={false}
          />
        </div>
      </div>
    </section>
  );
}

export default TextLoopSection;
