import { useEffect } from "react";
import { ArrowLeft, Download } from "lucide-react";
import { Link } from "react-router";
import { applyPageSeo } from "../utils/seo";

export default function ResumePage() {
  useEffect(() => {
    applyPageSeo({
      title: "Resume | Biozid Bhuiyan Tonoy — Cybersecurity Engineer",
      description:
        "View and download the resume of Biozid Bhuiyan Tonoy, Cybersecurity Engineer focused on SOC operations, SIEM monitoring, and threat analysis.",
      path: "/resume",
      type: "website",
    });
  }, []);

  return (
    <section className="resume-page">
      <div className="container">
        <div className="resume-page-header">
          <div className="resume-page-heading">
            <Link to="/" className="back-link">
              <ArrowLeft size={17} aria-hidden="true" />
              Back to home
            </Link>

            <span className="section-eyebrow">RESUME</span>

            <h1>Biozid Bhuiyan Tonoy</h1>

            <p>Cybersecurity Engineer · SOC Operations &amp; Threat Analysis</p>
          </div>

          <a
            href="/resume.pdf"
            download="Biozid-Bhuiyan-Tonoy-Resume.pdf"
            className="button button-primary"
          >
            <Download size={17} aria-hidden="true" />
            Download Resume (PDF)
          </a>
        </div>

        <p className="resume-note">
          To access clickable links inside the document, please download the PDF
          version above.
        </p>

        {/* Single-page resume preview */}
        <div className="resume-images">
          <img
            src="/resume-page-1.png"
            alt="Biozid Bhuiyan Tonoy Cybersecurity Engineer Resume preview"
            className="resume-page-image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
