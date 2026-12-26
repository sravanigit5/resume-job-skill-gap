import React from "react";
import "../styles/HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Upload Your Resume",
    description:
      "Upload your existing resume in PDF or DOCX format to get started."
  },
  {
    number: "02",
    title: "Paste Job Description",
    description:
      "Add the job description of the position you want to apply for."
  },
  {
    number: "03",
    title: "Analyze & Build",
    description:
      "Discover your skill gaps and create a tailored resume using your real qualifications."
  }
];

function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <div className="how-heading">
        <span>HOW IT WORKS</span>
        <h2>Three Simple Steps to Get Started</h2>
        <p>
          Turn your existing resume into a job-specific resume
          with a simple process.
        </p>
      </div>

      <div className="steps-container">
        {steps.map((step, index) => (
          <div className="step-card" key={index}>
            <div className="step-number">{step.number}</div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;