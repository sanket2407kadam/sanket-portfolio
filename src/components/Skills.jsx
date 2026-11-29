import { motion } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiLayers,
  FiServer,
  FiShare2,
  FiTool,
} from "react-icons/fi";
import {
  FaBootstrap,
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaReact,
} from "react-icons/fa";
import {
  SiApachemaven,
  SiHibernate,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skillCategories = [
  {
    id: "backend",
    number: "01",
    title: "Backend",
    description: "Application logic, services & APIs",
    icon: <FiServer />,
    badge: "Primary stack",
    skills: [
      { name: "Java", icon: <FaJava />, color: "#e5a078" },
      { name: "Spring Boot", icon: <SiSpringboot />, color: "#83c98a" },
      { name: "Spring MVC", icon: <FiLayers /> },
      { name: "Hibernate", icon: <SiHibernate />, color: "#c5b678" },
      { name: "JDBC", icon: <FiDatabase /> },
      { name: "Servlets", icon: <FiServer /> },
      { name: "REST APIs", icon: <FiShare2 /> },
      { name: "Microservices", icon: <FiLayers /> },
    ],
  },
  {
    id: "frontend",
    number: "02",
    title: "Frontend",
    description: "Responsive interfaces & experiences",
    icon: <FiCode />,
    skills: [
      { name: "HTML", icon: <FaHtml5 />, color: "#e88b64" },
      { name: "CSS", icon: <FaCss3Alt />, color: "#78a5ef" },
      { name: "JavaScript", icon: <FaJs />, color: "#e7ca68" },
      { name: "React.js", icon: <FaReact />, color: "#71cadb" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#78a5ef" },
      { name: "Bootstrap", icon: <FaBootstrap />, color: "#a894e3" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#71cadb" },
    ],
  },
  {
    id: "database",
    number: "03",
    title: "Database",
    description: "Relational & document databases",
    icon: <FiDatabase />,
    skills: [
      { name: "MySQL", icon: <SiMysql />, color: "#81a9df" },
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#81a9df" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#83c98a" },
    ],
  },
  {
    id: "tools",
    number: "04",
    title: "Tools",
    description: "Build, test & collaboration workflow",
    icon: <FiTool />,
    skills: [
      { name: "Git", icon: <FaGitAlt />, color: "#e88b64" },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Maven", icon: <SiApachemaven />, color: "#e5a078" },
      { name: "Postman", icon: <SiPostman />, color: "#e88b64" },
      { name: "Docker Basics", icon: <FaDocker />, color: "#78a5ef" },
      { name: "IntelliJ IDEA", icon: <FiCode />, color: "#a894e3" },
      { name: "VS Code", icon: <FiCode />, color: "#78a5ef" },
    ],
  },
];

function Skills() {
  return (
    <section className="section section-skills" id="skills">
      <div className="page-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Tools of the trade</span>
          <h2 className="section-title">
            My technical <span className="gradient-text">toolkit.</span>
          </h2>
          <p className="section-description">
            The languages, frameworks, and tools I use to build across the full stack.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.article
              className={`skill-card skill-card-${category.id} glass-panel`}
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <div className="skill-card-heading">
                <span className="skill-icon" aria-hidden="true">{category.icon}</span>
                <div className="skill-card-title">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
                <div className="skill-card-meta">
                  {category.badge && <span className="skill-focus">{category.badge}</span>}
                  <span className="skill-number">{category.number}</span>
                </div>
              </div>

              <ul className="skill-tags" aria-label={`${category.title} technologies`}>
                {category.skills.map((skill) => (
                  <li className="skill-tag" key={skill.name}>
                    <span
                      className="skill-tag-icon"
                      aria-hidden="true"
                      style={skill.color ? { color: skill.color } : undefined}
                    >
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>

              <div className="skill-card-footer">
                <span>{category.skills.length} technologies</span>
                <span className="skill-footer-line" aria-hidden="true" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
