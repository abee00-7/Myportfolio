import "./Hero.css";
import profileImage from "../../assets/images/profile.jpeg";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        <div className="hero-left">

          <h3>Hello, I'm</h3>

          <h1 className="hero-title">
            Abhinav <br />
            <span>Narayanan</span>
          </h1>

          <h2>
            MERN Stack Developer • Google Cloud Developer
          </h2>

          <p>
            Passionate about building modern, scalable and
            responsive web applications using MERN Stack and
            Google Cloud technologies with clean UI and
            high performance.
          </p>

          <div className="hero-buttons">

            <a href="#projects">
              <button className="btn primary-btn">
                View Projects
              </button>
            </a>

            <a href="#contact">
              <button className="btn secondary-btn">
                Contact Me
              </button>
            </a>

            <a
              href="/ABHINAV NARAYANAN CV Og.pdf"
              download="ABHINAV NARAYANAN CV Og.pdf"
            >
              <button className="btn cv-btn">
                My CV
              </button>
            </a>

          </div>

        </div>

        <div className="hero-right">

          <img
            src={profileImage}
            alt="profile"
            className="hero-image"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;