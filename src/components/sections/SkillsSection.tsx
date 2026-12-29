import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { skillGroups } from "../../data/skills";

export default function SkillsSection() {
  return (
    <section id="expertise" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="CYBERSECURITY EXPERTISE"
          title="Defensive capabilities & technical stack."
          description="Organized across SOC operations, SIEM monitoring, endpoint protection, and supporting infrastructure—distinguishing hands-on practice from active learning."
        />

        <div className="expertise-legend" aria-label="Skill proficiency legend">
          <span className="legend-item">
            <i className="legend-dot legend-dot-handson" />
            Hands-On Experience
          </span>
          <span className="legend-item">
            <i className="legend-dot legend-dot-learning" />
            Active Learning
          </span>
        </div>

        <div className="expertise-grid">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              className="expertise-card"
              key={group.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.45,
                delay: groupIndex * 0.06,
                ease: "easeOut",
              }}
            >
              <div className="expertise-card-header">
                <h3>{group.title}</h3>
                <p>{group.summary}</p>
              </div>

              <div className="expertise-tags">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`skill-chip skill-chip-${skill.level}`}
                    title={
                      skill.level === "hands-on"
                        ? "Hands-on experience"
                        : "Currently learning"
                    }
                  >
                    <i className="skill-chip-dot" aria-hidden="true" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
