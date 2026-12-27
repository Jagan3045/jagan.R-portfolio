import Image from "next/image";
export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <h2>JAGAN.R<span></span></h2>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

     
<section className="hero" id="about">
  <div className="hero-content">
    <p className="tag">COMPUTER SCIENCE & ENGINEERING</p>

    <h1>Hello, I'm <span>Jagan.R</span></h1>

    <h2>AI & ML Enthusiast | Software Developer</h2>

    <p>
      I am a postgraduate Computer Science and Engineering student
      passionate about Artificial Intelligence, Machine Learning,
      and developing innovative software solutions.
    </p>

    <div className="hero-buttons">
      <a className="primary-btn" href="#projects">
        Explore My Work
      </a>

      <a className="secondary-btn" href="/Jagan.R_Resume.pdf" download>
        Download Resume
      </a>
    </div>
  </div>

  <div className="profile-placeholder">
  <span>J</span>
  <p>AI & ML Developer</p>
</div>
</section>


      <section className="section" id="projects">
        <h2>Academic Projects</h2>

        <div className="project">
          <h3>Blockchain-Based Certificate Verification System</h3>
          <p>
            A blockchain-based approach to verify academic certificate
            authenticity and help reduce certificate forgery and manual verification.
          </p>
        </div>

        <div className="project">
          <h3>Coffee Shop Website</h3>
          <p>A website project focused on presenting a coffee shop and its offerings.</p>
        </div>

        <h2>Internship Project</h2>
        <div className="project">
          <h3>CampusPilot AI</h3>
          <p>
            An Agentic AI-driven framework integrating Artificial Neural
            Networks and Large Language Models for intelligent predictive analytics.
          </p>
        </div>
      </section>

      
<section className="section" id="contact">
  <h2>Let's Connect</h2>
  <p>I'm open to connecting with people and exploring opportunities.</p>

  
<section className="section" id="contact">
  <h2>Let's Connect</h2>
  <p>
    I'm interested in AI, Machine Learning, software development,
    and exploring new opportunities.
  </p>

  <div className="contact-links">
    <a href="mailto:jagandev3045@gmail.com">Email Me</a>

    <a
      href="https://github.com/Jagan3045"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/jagan-r-558a04278/"
      target="_blank"
      rel="noopener noreferrer"
    >
      LinkedIn
    </a>
  </div>
</section>

</section>


      <footer>© 2026 Jaga. All rights reserved.</footer>
    </main>
  );
}
