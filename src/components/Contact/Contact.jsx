import "./Contact.css";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h1 className="contact-title">
        Contact Me
      </h1>

      <div className="contact-container">

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaLinkedin className="contact-icon" />

          <h2>LinkedIn</h2>
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaGithub className="contact-icon" />

          <h2>GitHub</h2>
        </a>

        <a
          href="https://www.instagram.com/_.a.b.e.e?igsh=bnUybjg3YXN1OGll&utm_source=qr"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaInstagram className="contact-icon" />

          <h2>Instagram</h2>
        </a>

      </div>

    </section>
  );
}

export default Contact;