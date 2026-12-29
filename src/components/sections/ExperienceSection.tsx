import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experienceItems } from "../../data/experience";
import SectionHeading from "../ui/SectionHeading";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section section-muted">
      <div className="container">
        <SectionHeading
          eyebrow="PROFESSIONAL EXPERIENCE"
          title="Security operations & hands-on roles."
          description="Timeline of security monitoring, SOC workflows, and technical experience."
        />

        <div className="experience-timeline">
          {experienceItems.map((item, index) => (
            <motion.article
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <Briefcase size={15} />
              </div>

              <div className="timeline-card">
                <div className="timeline-header">
                  <div className="timeline-company-block">
                    {item.logoUrl && (
                      <div className="timeline-logo-wrap">
                        <img
                          src={item.logoUrl}
                          alt={`${item.company} logo`}
                          className="timeline-logo"
                        />
                      </div>
                    )}
                    <div>
                      <div className="timeline-title-row">
                        <h3>{item.role}</h3>
                        {/* {item.isPlaceholder && (
                          <span className="status-pill status-placeholder">
                            Placeholder — Update Details
                          </span>
                        )} */}
                      </div>
                      <p className="timeline-company">{item.company}</p>
                    </div>
                  </div>

                  <div className="timeline-meta">
                    <span>
                      <Calendar size={14} />
                      {item.period}
                    </span>
                    {item.location && (
                      <span>
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                <ul className="timeline-responsibilities">
                  {item.responsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>

                <div className="timeline-tools">
                  {item.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
