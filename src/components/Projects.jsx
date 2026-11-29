import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

const projects = [
  {
    name: "Mealora",
    category: "Food ordering · Full stack",
    description: "Java full stack food ordering application.",
    technologies: ["Spring Boot", "React / Next.js", "PostgreSQL"],
    github: "",
    demo: "",
    image: "/images/projects/mealora.jpg",
    imageAlt: "Overhead photograph of a colorful prepared meal",
  },
  {
    name: "StreamFlix",
    category: "Entertainment · Full stack",
    description: "Movie streaming platform.",
    technologies: ["Next.js", "Spring Boot", "PostgreSQL"],
    github: "",
    demo: "",
    image: "/images/projects/streamflix.jpg",
    imageAlt: "Vintage film projector casting light across a dark room",
  },
  {
    name: "HappyNest",
    category: "E-books · Web application",
    description: "E-book platform built with modern web technologies.",
    technologies: ["Next.js", "React"],
    github: "",
    demo: "",
    image: "/images/projects/happynest.jpg",
    imageAlt: "A neatly stacked collection of books",
  },
  {
    name: "ShopKart",
    category: "E-commerce · Frontend",
    description: "Flipkart-inspired e-commerce frontend.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    github: "",
    demo: "",
    image: "/images/projects/shopkart.jpg",
    imageAlt: "Apparel and accessories displayed in a retail shop",
  },
];

function ProjectLinks({ github, demo }) {
  const links = [
    { label: "GitHub", href: github, icon: <FiGithub /> },
    { label: "Live demo", href: demo, icon: <FiArrowUpRight /> },
  ].filter((link) => link.href);

  if (!links.length) return null;

  return (
    <div className="project-links">
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.icon}
          {link.label}
        </a>
      ))}
    </div>
  );
}

function Projects() {
  return (
    <section className="section section-projects" id="projects">
      <div className="page-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Selected work</span>
          <h2 className="section-title">Projects I’m <span className="gradient-text">building.</span></h2>
          <p className="section-description">
            A selection of applications and interfaces from my development journey.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card glass-panel"
              key={project.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.48, delay: index * 0.06 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="project-cover">
                <img
                  className="project-cover-image"
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="project-body">
                <div className="project-title-row">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-index">0{index + 1}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <ul className="project-tags" aria-label={`${project.name} technologies`}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <ProjectLinks github={project.github} demo={project.demo} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
