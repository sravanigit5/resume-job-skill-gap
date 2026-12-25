import React from "react";
import "../styles/Hero.css";

function Hero() {
  const scrollToFeatures = () => {
    document.getElementById("features").scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Build a Resume That Gets You Hired</h1>

        <p>
          Create professional, job-specific resumes with smart resume
          analysis and skill gap detection.
        </p>

        <div className="hero-buttons">
          <button className="primary-button"onClick={() => {
  document.getElementById("resume-builder").scrollIntoView({
    behavior: "smooth",
  });
}} >
            Build My Resume
          </button>

          <button className="secondary-button" onClick={scrollToFeatures}>
            Explore Features
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="resume-card">
          <h3>John Doe</h3>
          <p>Frontend Developer</p>
          <hr />
          <h4>Skills</h4>
          <div className="skill-tags">
            <span>React</span>
            <span>JavaScript</span>
            <span>CSS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;