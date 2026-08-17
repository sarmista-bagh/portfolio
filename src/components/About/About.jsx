import React from "react";
import { getImageUrl } from "../../utils";
import "../About/About.css";

export const About = () => {
  return (
    <section className="aboutContainer" id="about">
      <h2 className="aboutTitle">About</h2>
      <div className="aboutContent">
        <img
          src={getImageUrl("about/aboutImage.png")}
          alt="me setting with laptop"
          className="aboutImg"
        />
        <ul className="aboutItems">
          <li className="aboutItem">
            <img src={getImageUrl("about/cursorIcon.png")} alt="cursor Icon" />
            <div className="aboutItemText">
              <h3>Turning Ideas into Exceptional Digital Experiences</h3>
              <p>
                I specialize in developing modern, responsive, and
                high-performance web applications using React and the latest
                frontend technologies. My approach combines clean, scalable code
                with intuitive design to deliver seamless, accessible, and
                engaging user experiences across all devices.
              </p>
            </div>
          </li>
          <li className="aboutItem">
            <img src={getImageUrl("about/serverIcon.png")} alt="server Icon" />
            <div className="aboutItemText">
              <h3>Creating Secure & High-Performance Backend Systems</h3>
              <p>
                I specialize in building scalable backend applications using
                Node.js, Express.js, and MongoDB. I develop RESTful APIs,
                implement secure authentication, manage databases efficiently,
                and optimize application performance to create reliable and
                production-ready web solutions.
              </p>
            </div>
          </li>
          <li className="aboutItem">
            <img src={getImageUrl("about/cursorIcon.png")} alt="UI Icon" />
            <div className="aboutItemText">
              <h3>Crafting User-Focused Designs</h3>
              <p>
                I create clean, modern, and responsive user interfaces with a
                strong focus on usability, accessibility, and visual
                consistency. By combining thoughtful design principles with
                frontend development, I deliver intuitive digital experiences
                that are both engaging and easy to use across all devices.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
