import { motion } from "framer-motion";
import { FiAward, FiCheck } from "react-icons/fi";

function Experience() {
  return (
    <section className="section section-experience" id="experience">
      <div className="page-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Recognition</span>
          <h2 className="section-title">A milestone worth <span className="gradient-text">sharing.</span></h2>
        </motion.div>

        <motion.article
          className="achievement-card glass-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div className="achievement-icon"><FiAward aria-hidden="true" /></div>
          <div className="achievement-copy">
            <span className="achievement-label"><FiCheck aria-hidden="true" /> Achievement · 2025</span>
            <h3>Winner — SEED Bug Bash Competition</h3>
            <p>Recognized as the winner of the SEED Bug Bash Competition 2025.</p>
          </div>
          <span className="achievement-year">2025</span>
        </motion.article>
      </div>
    </section>
  );
}

export default Experience;
