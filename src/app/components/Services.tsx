import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Services() {
  return (
    <section
      className="portfolio-panel service-section section-reveal"
      id="services"
    >
      <div className="section-content">
        <div className="section-heading">
          <p>What I do</p>
          <h3>
            Design and development, from first sketch to final screen.
          </h3>
        </div>
        <div className="service-grid">
          {[
            [
              "01",
              "UX & UI Design",
              "User flows, wireframes, prototypes and polished interface systems.",
            ],
            [
              "02",
              "Web Development",
              "Responsive, accessible websites built with clean and maintainable code.",
            ],
            [
              "03",
              "Design Systems",
              "Reusable components and foundations that keep products consistent.",
            ],
          ].map(([number, title, copy]) => (
            <motion.article
              className="service-card"
              key={title}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 250, damping: 18 }}
            >
              <span>{number}</span>
              <h4>{title}</h4>
              <p>{copy}</p>
              <ArrowUpRight size={22} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
