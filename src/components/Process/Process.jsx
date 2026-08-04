import React from 'react';
import { FaFlag, FaChartBar, FaRegCreditCard } from 'react-icons/fa';
import './Process.css';

const Process = () => {
  const steps = [
    {
      id: 1,
      icon: FaFlag,
      title: 'General concept',
      description: 'Far far away, behind mountains, far from the countries Vokalia.',
      top: '76%',
      left: '13%',
      contentPos: 'above'
    },
    {
      id: 2,
      icon: FaChartBar,
      title: 'Post product',
      description: 'Far far away, behind mountains, far from the countries Vokalia.',
      top: '31%',
      left: '43%',
      contentPos: 'below'
    },
    {
      id: 3,
      icon: FaRegCreditCard,
      title: 'Design process',
      description: 'Far far away, behind mountains, far from the countries Vokalia.',
      top: '55%',
      left: '77%',
      contentPos: 'below'
    }
  ];

  return (
    <section className="process-section">
      <div className="container">
        <div className="process-header">
          <div className="process-eyebrow">
            <span className="eyebrow-line" />
            <span>TechLearn Process</span>
            <span className="eyebrow-line" />
          </div>
          <h2 className="process-title">How it works<span className="title-dot">.</span></h2>
        </div>

        <div className="process-deco-number" aria-hidden="true">03</div>

        <div className="process-timeline">
          <svg
            className="process-svg"
            viewBox="0 0 1000 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.35" />
                <stop offset="15%" stopColor="#2563eb" stopOpacity="1" />
                <stop offset="85%" stopColor="#2563eb" stopOpacity="1" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <path
              d="M 60 340
                 C 100 322, 128 312, 150 300
                 C 230 258, 300 160, 430 130
                 C 505 112, 555 270, 605 302
                 C 660 336, 715 262, 760 232
                 C 825 190, 885 208, 950 214"
              stroke="url(#pathGradient)"
              strokeWidth="4"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.id}
                className={`process-step content-${step.contentPos}`}
                style={{ top: step.top, left: step.left }}
              >
                <div className="step-icon-wrapper">
                  <div className="step-icon">
                    <IconComponent />
                  </div>
                </div>

                <div className="step-content">
                  <span className="step-number" aria-hidden="true">{step.id}</span>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;