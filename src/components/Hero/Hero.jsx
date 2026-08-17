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

        <h2 className="subtitle">Full Stack Web Developer | MERN Stack</h2>

        <p className="description">
          I'm a passionate Full Stack Web Developer with hands-on experience
          building responsive and user-friendly web applications using React.js,
          Node.js, Express.js, MongoDB, PostgreSQL, and MySQL. I enjoy
          developing scalable applications, creating RESTful APIs, managing
          databases, and building modern user interfaces. I'm continuously
          learning new technologies and improving my skills to create efficient
          and high-quality web solutions.
        </p>

        <div className="buttons">
          <a href="mailto:sarmistabagh88@gmail.com" className="contactBtn">
            Contact Me
          </a>

          <a
            href="https://github.com/sarmista-bagh"
            target="_blank"
            rel="noopener noreferrer"
            className="githubBtn"
          >
            GitHub
          </a>
        </div>
      </div>

      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Sarmista Bagh - Full Stack Web Developer"
        className="heroImg"
      />

      <div className="topBlur"></div>
      <div className="bottomBlur"></div>
    </section>
  );
};
