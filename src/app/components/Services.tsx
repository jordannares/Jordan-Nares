import { motion } from "motion/react"

import { ArrowUpRight, Blocks, PanelsTopLeft } from "lucide-react"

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
            Websites built to look sharp, work smoothly, and grow with you.
          </h3>
        </div>
        <div className="service-grid">
          {[
            {
              number: "01",

              title: "Website Design",

              copy: "Distinctive, responsive websites designed around your brand and your audience.",

              className: "website",

              visual: (
                <div className="website-window">
                  <div className="website-window-bar">
                    <i />
                    <i />
                    <i />
                    <span>studio.site</span>
                  </div>
                  <div className="website-window-page">
                    <div className="website-nav">
                      <b>STUDIO</b>
                      <span>MENU +</span>
                    </div>
                    <div className="website-hero">
                      <span>GOOD IDEAS</span>
                      <strong>
                        MAKE
                        <br />
                        AN IMPACT.
                      </strong>
                      <i />
                    </div>
                    <div className="website-page-lines">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              ),
            },

            {
              number: "02",

              title: "WordPress",

              copy: "Flexible WordPress websites that are easy to manage, update, and make your own.",

              className: "wordpress",

              visual: (
                <>
                  <div className="wordpress-mark">W</div>
                  <div className="wordpress-editor">
                    <div>
                      <span>PAGE BUILDER</span>
                      <i />
                    </div>
                    <b />
                    <b />
                    <b />
                    <div className="wordpress-editor-colors">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </>
              ),
            },

            {
              number: "03",

              title: "UX & UI Design",

              copy: "Clear user journeys and polished interfaces that make every interaction feel intuitive.",

              className: "ux",

              visual: (
                <>
                  <div className="ux-phone">
                    <div className="ux-phone-top">
                      <i />
                      <i />
                    </div>
                    <div className="ux-avatar" />
                    <b />
                    <span />
                    <div className="ux-phone-button">Explore</div>
                    <div className="ux-phone-tabs">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                  <div className="ux-float-card">
                    <i />
                    <span />
                    <span />
                  </div>
                </>
              ),
            },

            {
              number: "04",

              title: "Design Systems",

              copy: "Reusable components and visual foundations that keep your product consistent.",

              className: "systems",

              visual: (
                <>
                  <div className="systems-board">
                    <div className="systems-colors">
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="systems-type">
                      <b />
                      <span />
                      <span />
                    </div>
                    <div className="systems-components">
                      <span>
                        <Blocks size={14} /> Button
                      </span>
                      <i />
                      <i />
                    </div>
                  </div>
                  <div className="systems-badge">
                    <PanelsTopLeft size={17} />
                  </div>
                </>
              ),
            },
          ].map(({ number, title, copy, className, visual }) => (
            <motion.article
              className={`service-card service-card--${className}`}
              key={title}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 250, damping: 18 }}
            >
              <div className="service-card-top">
                <span>{number}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
              <div
                className={`service-art service-art--${className}`}
                aria-hidden="true"
              >
                {visual}
              </div>
              <h4>{title}</h4>
              <p>{copy}</p>
              <div className="service-card-footer">
                <span>Explore service</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
