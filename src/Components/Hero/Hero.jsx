import React from "react";
import "./Hero.css";
import ankit from "../../assets/ankit.jpeg";
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  // const [menu, setMenu] = useState("");
  return (
    <div id="home" className="hero">
      <img src={ankit} alt="" />
      <h1>Hi, <span>I'm Ankit Soni</span> BSc Computer Science Student</h1>
      <p>
        I love coding, learning modern technologies, and building creative projects that make an impact.
      </p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink href="#contact" offset="50" onClick={() => setMenu("contact")}>Contact With Me</AnchorLink></div>
        <div className="hero-resume">My Resume</div>
      </div>
    </div>
  );
};

export default Hero;
