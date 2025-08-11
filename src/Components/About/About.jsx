import React from "react";
import "./About.css";
import ankit from "../../assets/ankit.jpeg";
const About = () => {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About Me</h1>
        {/* <img src={ankit} alt="" /> */}
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src={ankit} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I am a dedicated BSc Computer Science student with a keen interest
              in technology and problem-solving.
            </p>
            <p>
              My goal is to improve my skills in programming and web development
              while working on creative projects.
            </p>
          </div>

          <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS</p>
              <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>JavaScript</p>
              <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p>React JS</p>
              <hr style={{ width: "60%" }} />
            </div>
            <div className="about-skill">
              <p>Python</p>
              <hr style={{ width: "50%" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>4+</h1>
          <p>College Projects</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>3+</h1>
          <p>Certifications Earned</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>5+</h1>
          <p>Technical Skills</p>
        </div>
      </div>
    </div>
  );
};

export default About;
