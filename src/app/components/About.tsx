import { motion } from "motion/react";

export default function About() {
  return (
    <section
      className="portfolio-panel about-section section-reveal"
      id="about"
    >
      <div className="section-content about-content">
        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">Hello, I’m Jordan</p>
          <h3>
            I care about the details people notice and the ones they feel.
          </h3>
          <p>
            I combine visual thinking with practical development to create
            thoughtful products that are easy to use, distinctive and ready to
            scale.
          </p>
        </motion.div>
        <motion.div
          className="about-mark"
          whileHover={{ rotate: 3, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 180 }}
        >
          <span>JN</span>
          <small>DESIGN + CODE</small>
        </motion.div>
      </div>
    </section>
  );
}
