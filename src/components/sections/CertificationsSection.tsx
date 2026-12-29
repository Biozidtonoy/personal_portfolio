import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";
import { certificationItems } from "../../data/certifications";
import SectionHeading from "../ui/SectionHeading";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section section-muted">
      <div className="container">
        <SectionHeading
          eyebrow="CERTIFICATIONS & LEARNING"
          title="Continuous security development."
          description="Structured learning tracks and an extensible framework for verified certifications as they are completed."
        />

        <div className="certifications-grid">
          {certificationItems.map((item, index) => (
            <motion.article
              key={item.id}
              className="cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
            >
              <div className="cert-card-top">
                <span className="cert-icon" aria-hidden="true">
                  {item.status === "Earned" ? (
                    <Award size={18} />
                  ) : (
                    <BookOpen size={18} />
                  )}
                </span>

                <span
                  className={`status-pill ${
                    item.isPlaceholder
                      ? "status-placeholder"
                      : item.status === "Earned"
                        ? "status-earned"
                        : "status-learning"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h3>{item.title}</h3>
              <p className="cert-issuer">
                {item.issuer}
                {item.date ? ` · ${item.date}` : ""}
              </p>
              <p className="cert-description">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
