import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router";

export default function ResumeSection() {
  return (
    <section className="section resume-section" id="resume">
      <div className="container">
        <div className="resume-card">
          <div className="resume-card-content">
            <span className="section-eyebrow">RESUME</span>

            <h2>
              Review my technical background
              <br />
              and security experience.
            </h2>

            <p>
              View my resume online or download the PDF for a concise summary of
              my cybersecurity labs, technical skills, education, and projects.
            </p>

            <div className="resume-card-actions">
              <Link to="/resume" className="button button-primary">
                View Resume
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <a
                href="/resume.pdf"
                download="Biozid-Bhuiyan-Tonoy-Resume.pdf"
                className="button button-secondary"
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
