import { motion } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiLayers,
  FiServer,
} from "react-icons/fi";

const focusAreas = [
  { title: "Backend development", icon: <FiServer /> },
  { title: "REST API development", icon: <FiCode /> },
  { title: "Database management", icon: <FiDatabase /> },
  { title: "Frontend development", icon: <FiLayers /> },
];

function About() {
  return (
    <section className="section section-about" id="about">
      <div className="page-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">A little about me</span>
          <h2 className="section-title">Engineering with <span className="gradient-text">purpose.</span></h2>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-copy glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="about-lead">
              I enjoy turning ideas into useful, dependable software.
            </p>
            <p>
              As a Java Full Stack Developer, I work across the application
              stack: building backend services with Java and Spring, designing
              REST APIs, working with databases, and creating responsive
              interfaces for the web.
            </p>
            <p>
              I care about clear, maintainable code and a thoughtful user
              experience. I’m a curious problem-solver who values continuous
              learning and enjoys exploring better ways to build software.
            </p>
          </motion.div>

          <div className="focus-grid">
            {focusAreas.map((item, index) => (
              <motion.div
                className="focus-card glass-panel"
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: index * 0.07 }}
              >
                <span className="focus-icon" aria-hidden="true">{item.icon}</span>
                <span>{item.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
