"use client";

"use client";

import { useState } from "react";
import { motion } from "motion/react";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  BrainCircuit,
  Database,
  Layers,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
const skills = [
  "Python",
  "Java",
  "C",
  "C++",
  "HTML",
  "CSS",
  "JavaScript",
  "SQL",
  "Machine Learning",
  "Next.js",
];

const projects = [
  {
    number: "01",
    title: "CampusPilot AI",
    category: "AI / Machine Learning",
    description:
      "An agentic AI-driven framework that combines artificial neural networks and large language models for intelligent predictive analytics.",
    technologies: ["Python", "Streamlit", "Scikit-learn", "ANN", "LLMs"],
  },
  {
    number: "02",
    title: "Blockchain-Based Certificate Verification",
    category: "Blockchain",
    description:
      "A blockchain-based approach to verify academic certificate authenticity and help reduce certificate forgery and manual verification.",
    technologies: ["Blockchain", "Web Development"],
  },
  {
    number: "03",
    title: "Coffee Shop Website",
    category: "Web Development",
    description:
      "A website project created to present a coffee shop and its offerings through a web interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      {/* Navigation */}
      <header className="navbar">
        <a className="logo" href="#home">
          J<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Let's talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Hero */}
      <section className="hero section-container" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot" />
            ME Computer Science & Engineering
          </div>

          <p className="eyebrow">HELLO, WORLD. I'M</p>

          <h1>
            Jagan.R<span className="gradient-text"></span>
            <br />
            <span className="hero-subtitle">Building ideas into reality.</span>
          </h1>

          <p className="hero-description">
            I'm a Computer Science student interested in AI, machine learning,
            and web development. I enjoy learning new technologies and building
            practical projects that solve real problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <a
              href="/Jagan.R_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              View resume <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Jagan3045"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/jagan-r-558a04278/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a href="mailto:jagandev3045@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="profile-card">
            <span className="profile-initials">J</span>
            <span className="profile-caption">DEVELOPER • LEARNER</span>
          </div>
          <div className="floating-icon floating-code">
            <Code2 />
          </div>
          <div className="floating-icon floating-brain">
            <BrainCircuit />
          </div>
          <div className="floating-icon floating-database">
            <Database />
          </div>
        </motion.div>

        <a className="scroll-indicator" href="#about">
          <ArrowDown size={16} /> Scroll to explore
        </a>
      </section>

      {/* About */}
      <motion.section
        className="section-container content-section"
        id="about"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">01 / ABOUT</p>
        <div className="section-heading-row">
          <h2>
            Curious mind.
            <br />
            <span className="muted-heading">Continuous growth.</span>
          </h2>
          <p className="section-intro">
            I’m pursuing a Master of Engineering in Computer Science and
            Engineering at Indira Institute of Engineering and Technology.
            My interests include intelligent applications, software
            development, and exploring how technology can solve everyday
            challenges.
          </p>
        </div>

        <div className="about-highlights">
          <div>
            <BrainCircuit />
            <h3>AI & Machine Learning</h3>
            <p>Exploring predictive models and intelligent applications.</p>
          </div>
          <div>
            <Code2 />
            <h3>Development</h3>
            <p>Building web projects and strengthening programming skills.</p>
          </div>
          <div>
            <Layers />
            <h3>Problem Solving</h3>
            <p>Learning by experimenting, building, and improving.</p>
          </div>
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section
        className="section-container content-section"
        id="skills"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">02 / SKILLS</p>
        <h2>
          Tools I work <span className="muted-heading">with</span>
        </h2>
        <p className="section-description">
          Technologies and concepts I have worked with or am currently learning.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <Code2 size={18} />
              <span>{skill}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section
        className="section-container content-section"
        id="projects"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">03 / SELECTED WORK</p>
        <div className="section-heading-row">
          <h2>
            Projects that
            <br />
            <span className="muted-heading">show my journey.</span>
          </h2>
          <p className="section-intro">
            A selection of academic and development projects I have worked on.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <span className="project-number">{project.number}</span>
              <div className="project-main">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
              <span className="project-arrow">
                <ArrowUpRight />
              </span>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* Education and internship */}
<motion.section
  className="section-container content-section"
  id="education"
  initial={{ opacity: 0, y: 35 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
>
  <p className="section-label">04 / EXPERIENCE & EDUCATION</p>
  <h2>
    My learning <span className="muted-heading">path.</span>
  </h2>

  <div className="timeline">
    <div className="timeline-item">
      <span className="timeline-dot" />
      <p className="timeline-type">EDUCATION</p>
      <h3>Master of Engineering — Computer Science and Engineering</h3>
      <p>Indira Institute of Engineering and Technology</p>
      <p className="timeline-year">2026 – Present (Pursuing)</p>
    </div>

    <div className="timeline-item">
      <span className="timeline-dot" />
      <p className="timeline-type">INTERNSHIP PROJECT</p>
      <h3>Machine Learning Internship — CampusPilot AI</h3>
      <p>
        Worked on an agentic AI and machine learning project involving
        dataset analysis, preprocessing, model evaluation, and predictive
        analytics.
      </p>
      <p className="timeline-year">2026 [AUG-NOV] (Completed)</p>
    </div>

    <div className="timeline-item">
      <span className="timeline-dot" />
      <p className="timeline-type">EDUCATION</p>
      <h3>Bachelor of Engineering — Computer Science and Engineering</h3>
      <p>Jaya Engineering College</p>
      <p className="timeline-year">[2022] – [2026] (Completed)</p>
    </div>
  </div>
</motion.section>

      {/* Contact */}
      <motion.section
        className="section-container contact-section"
        id="contact"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">05 / CONTACT</p>
        <h2>
          Have an idea?
          <br />
          <span className="gradient-text">Let's connect.</span>
        </h2>
        <p className="contact-description">
          Interested in technology, collaboration, or sharing ideas? Feel free
          to reach out.
        </p>
        <a className="primary-btn contact-btn" href="mailto:jagandev3045@gmail.com">
          Send me an email <Mail size={18} />
        </a>

        <div className="contact-socials">
          <a href="https://github.com/Jagan3045" target="_blank" rel="noreferrer">
            <FaGithub size={18} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jagan-r-558a04278/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin size={18} /> LinkedIn
          </a>
        </div>
      </motion.section>

            <footer className="footer">
        <a className="logo" href="#home">
          J<span>.</span>
        </a>

        <p>Designed and built by Jagan.R</p>

        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </main>
  );
}
  