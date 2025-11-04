import React from "react";
import "../Contact/Contact.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
    return (
        <footer className="footer" id="contact">
            <div className="contactContainer">
                <div className="contactIntro">
                    <h2>Let’s Connect</h2>
                    <p>I'm always open to new opportunities and collaborations. Drop me a line!</p>
                </div>
                <div className="contactLinks">
                    <a
                        href="mailto:sarmistabagh88@gmail.com"
                        className="contactItem"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={getImageUrl("contact/emailIcon.png")} alt="Email" />
                        <span>sarmistabagh88@gmail.com</span>
                    </a>
                    <a
                        href="https://www.linkedin.com/feed/"
                        className="contactItem"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={getImageUrl("contact/linkedinIcon.png")} alt="LinkedIn" />
                        <span>linkedin.com/in/sarmista-bagh-388335280</span>
                    </a>
                    <a
                        href="https://github.com/sarmista-bagh"
                        className="contactItem"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={getImageUrl("contact/githubIcon.png")} alt="GitHub" />
                        <span>github.com/sarmista</span>
                    </a>
                </div>
            </div>
        </footer>
    );
};
