//

import React from "react";
import { getImageUrl } from "../../utils";
import "./Hero.css";

export const Hero = () => {
  return (
    <section className="container">
      <div className="content">
        <h1 className="titleHero">
          Hi, I'm <span className="highlight">Sarmista Bagh</span>
        </h1>

        <h2 className="subtitle">React Frontend Developer</h2>

        <p className="description">
          I'm a passionate React Frontend Developer with experience building
          responsive, modern, and user-friendly web applications using React.js,
          JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, and REST APIs. I
          enjoy creating clean, intuitive interfaces and continuously improving
          my skills by learning new technologies.
        </p>

        <a href="mailto:sarmistabagh88@gmail.com" className="contactBtn">
          Contact Me
        </a>
      </div>

      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Sarmista Bagh"
        className="heroImg"
      />

      <div className="topBlur"></div>
      <div className="bottomBlur"></div>
    </section>
  );
};
