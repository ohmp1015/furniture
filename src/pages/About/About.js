import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>About <span>Furniture</span></h1>
        <p>
          Redefining comfort, elegance, and functionality — one space at a time.
        </p>
      </div>

      <div className="about-content">
        <p>
          Welcome to <strong>Furniture</strong>, your trusted partner in creating stylish and 
          comfortable homes. We believe that furniture is more than function — it’s 
          an expression of who you are and the lifestyle you live.
        </p>
        <p>
          Founded with a passion for design and craftsmanship, we bring you 
          collections that blend <strong>durability</strong>, <strong>affordability</strong>, 
          and <strong>aesthetic charm</strong>. Whether it’s a cozy living room, 
          a modern office, or a relaxing outdoor setup, we help you find pieces 
          that fit your story.
        </p>
        <p>
          Our dedicated team is here to ensure a seamless shopping experience 
          — from inspiration to installation.
        </p>
      </div>

      <div className="about-highlights">
        <div className="highlight-card">
          <h2>Our Mission</h2>
          <p>
            To transform every house into a home by delivering furniture that 
            brings <strong>comfort</strong>, <strong>joy</strong>, and <strong>purpose</strong> 
            to everyday life.
          </p>
        </div>

        <div className="highlight-card">
          <h2>Our Vision</h2>
          <p>
            To be a <strong>global leader</strong> in innovative furniture design, 
            known for <strong>quality</strong>, <strong>affordability</strong>, 
            and <strong>exceptional service</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
