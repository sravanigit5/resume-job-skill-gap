
import React from "react";
import "../styles/Features.css";

const features = [
  {
    icon: "📄",
    title: "Resume Analysis",
    description:
      "Upload your existing resume and understand how well it matches your target job."
  },
  {
    icon: "🎯",
    title: "Skill Gap Detection",
    description:
      "Identify missing skills and discover what you need to learn for your dream role."
  },
  {
    icon: "✨",
    title: "Job-Specific Resume",
    description:
      "Create a tailored resume that highlights your relevant qualifications and projects."
  },
  {
    icon: "🚀",
    title: "ATS-Friendly Templates",
    description:
      "Build clean, professional resumes designed to be easy for applicant tracking systems to read."
  }
];

function Features() {
  return (
    <section className="features-section" id="features">
      <div className="features-heading">
        <span>OUR FEATURES</span>
        <h2>Everything You Need to Build a Better Resume</h2>
        <p>
          Smart tools to help you understand job requirements
          and present your qualifications effectively.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
