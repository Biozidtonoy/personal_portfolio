import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/educationSection.css";

interface EducationEntry {
  id: string;
  level: string;
  period: string;
  degree: string;
  institution: string;
  grade: string;
  honor?: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
  imageFocus?: string;
}

const educationEntries: EducationEntry[] = [
  {
    id: "iub-bsc",
    level: "BACHELOR'S DEGREE",
    period: "Apr 2022 – Dec 2026",
    degree: "Bachelor of Science, Computer Science & Engineering",
    institution: "Independent University, Bangladesh",
    grade: "Grade: 3.60 out of 4.00",
    honor:
      "Dean’s Merit List — For attaining a CGPA of 3.50 or more in the second successive semester.",
    imageUrl: "/Graduation_picture.png",
    imageAlt: "Biozid Bhuiyan Tonoy in graduation gown at Independent University, Bangladesh",
    imagePosition: "left",
    imageFocus: "center 18%",
  },
  {
    id: "baf-shaheen-hsc",
    level: "HIGHER SECONDARY CERTIFICATE",
    period: "Jan 2018 – Apr 2020",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "BAF Shaheen College Dhaka",
    grade: "GPA: 5.00",
    imageUrl: "/college_picture.jpeg",
    imageAlt: "BAF Shaheen College Dhaka",
    imagePosition: "right",
    imageFocus: "center center",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <SectionHeading
          eyebrow="EDUCATION"
          title="Academic background."
          description="My academic foundation in computer science, engineering, and analytical problem solving."
        />

        <div className="education-cards">
          {educationEntries.map((entry, index) => {
            const isImageRight = entry.imagePosition === "right";

            return (
              <motion.article
                key={entry.id}
                className={`education-card ${isImageRight ? "education-card-reverse" : ""
                  }`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                <div className="education-media">
                  <img
                    src={entry.imageUrl}
                    alt={entry.imageAlt}
                    loading="lazy"
                    style={{ objectPosition: entry.imageFocus ?? "center" }}
                  />
                  <div className="education-media-overlay" aria-hidden="true" />
                </div>

                <div className="education-body">
                  <div className="education-meta-top">
                    <span className="education-label">
                      <GraduationCap size={14} aria-hidden="true" />
                      {entry.level}
                    </span>
                    <span className="education-period">
                      <Calendar size={13} aria-hidden="true" />
                      {entry.period}
                    </span>
                  </div>

                  <h3>{entry.degree}</h3>

                  <p className="education-institution">{entry.institution}</p>

                  <div className="education-grade-row">
                    <span className="education-grade-pill">{entry.grade}</span>
                  </div>

                  {entry.honor && (
                    <div className="education-honor">
                      <Award size={17} aria-hidden="true" />
                      <p>{entry.honor}</p>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
