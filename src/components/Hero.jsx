import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { FaJava } from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/sanket2407kadam",
    icon: <FiGithub />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sanket-kadam2004",
    icon: <FiLinkedin />,
  },
];

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="hero-content page-container">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="eyebrow"><span className="eyebrow-dot" /> Java Full Stack Developer</p>
          <h1>
            Hi, I’m <span className="gradient-text">Sanket Kadam</span>
            <span className="hero-heading-sub">I build for the web.</span>
          </h1>
          <p className="hero-description">
            I’m a passionate Java Full Stack Developer focused on building
            scalable, responsive, and user-friendly web applications—from
            dependable backend systems and REST APIs to thoughtful frontend
            experiences.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View my projects <FiArrowUpRight aria-hidden="true" />
            </a>
            <a
              className="button button-secondary"
              href="/resume.pdf"
              download="Sanket_Kadam_Resume.pdf"
            >
              <FiDownload aria-hidden="true" /> Download resume
            </a>
          </div>

          <div className="hero-socials" aria-label="Social profiles">
            <span>Find me on</span>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-portrait-wrap"
          initial={{ opacity: 0, scale: 0.97, x: 18 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
        >
          <div className="portrait-orbit" aria-hidden="true" />
          <div className="portrait-card">
            <img
              className="hero-portrait"
              src="/images/profile.png"
              alt="Portrait of Sanket Kadam"
              fetchPriority="high"
            />
            <div className="portrait-caption">
              <span className="portrait-caption-mark">&lt;/&gt;</span>
              <span>
                <strong>Java Full Stack</strong>
                <small>Developer</small>
              </span>
              <span className="portrait-caption-dot" aria-hidden="true" />
            </div>
          </div>
          <div className="floating-tech-chip chip-java"><FaJava aria-hidden="true" /> Java</div>
          <div className="floating-tech-chip chip-spring"><SiSpringboot aria-hidden="true" /> Spring Boot</div>
        </motion.div>
      </div>

      <a className="scroll-cue" href="#about">
        <span>Scroll to explore</span>
        <FiArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}

export default Hero;
