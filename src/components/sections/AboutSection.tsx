import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";

const paragraphs = [
  `I am a Cybersecurity Engineer focused on SOC operations, SIEM monitoring, endpoint protection, and threat analysis. My work centers on understanding how systems behave under normal conditions so anomalous activity can be detected, investigated, and contained early.`,

  `Through hands-on work with Wazuh SIEM, CrowdStrike EDR monitoring, and Windows Event Log analysis, I have built practical experience in log collection, alert review, and security incident investigation. My background in computer science and systems engineering helps me trace issues across endpoints, networks, and applications.`,

  `I am continuously deepening my skills in threat hunting, MITRE ATT&CK adversary mapping, Linux administration, and Windows Server / Active Directory security—documenting my lab builds and investigations to grow as a defender and contribute effectively to security operations teams.`,
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="ABOUT"
          title="Defending systems through visibility and analysis."
          description="Practical SOC operations, structured log investigation, and continuous security learning."
        />

        <div className="about-grid">
          <motion.div
            className="about-large"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="about-number">PRIMARY FOCUS</span>
            <h3>Cybersecurity Engineer</h3>
            <p className="about-role-tags">
              SOC Operations · SIEM Monitoring · Endpoint Security · Threat Analysis
            </p>
          </motion.div>

          <div className="about-text">
            {paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
