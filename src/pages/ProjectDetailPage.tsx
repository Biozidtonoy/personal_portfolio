import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Info,
  Shield,
  Terminal,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { projects } from "../data/projects";
import { applyPageSeo } from "../utils/seo";
import "../styles/projectDetailsPage.css";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (!project) {
      applyPageSeo({
        title: "Project Not Found | Biozid Bhuiyan Tonoy",
        description: "The requested project or lab case study could not be found.",
        path: `/projects/${slug ?? ""}`,
        type: "website",
      });
      return;
    }

    applyPageSeo({
      title: `${project.title} | Biozid Bhuiyan Tonoy`,
      description: project.shortDescription,
      path: `/projects/${project.slug}`,
      type: "article",
    });
  }, [project, slug]);

  if (!project) {
    return (
      <section className="pd-not-found">
        <div className="pd-container">
          <span className="pd-label">ERROR 404</span>
          <h1>Project not found.</h1>
          <p>The project or lab case study you are looking for does not exist.</p>
          <Link to="/projects" className="pd-back-button">
            <ArrowLeft size={17} />
            Back to projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pd-page">
      <div className="pd-container">
        <Link to="/projects" className="pd-back-link">
          <ArrowLeft size={17} />
          <span>Back to projects</span>
        </Link>

        <header className="pd-header">
          <div className="pd-meta-row">
            <span className="pd-label">{project.category}</span>
            <span className={`project-kind-badge project-kind-${project.kind}`}>
              <Shield size={12} aria-hidden="true" />
              {project.kindLabel}
            </span>
          </div>

          <h1 className="pd-title">{project.title}</h1>
          <p className="pd-description">{project.description}</p>

          {project.scopeNote && (
            <div className="pd-scope-note" role="note">
              <Info size={17} aria-hidden="true" />
              <p>{project.scopeNote}</p>
            </div>
          )}

          {(project.githubUrl || project.liveUrl) && (
            <div className="pd-header-actions">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  <Code2 size={17} />
                  View on GitHub
                  <ArrowUpRight size={16} />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  <ExternalLink size={17} />
                  Live Demo
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          )}
        </header>

        {project.problemStatement && (
          <section className="pd-section">
            <span className="pd-label">PROBLEM STATEMENT</span>
            <p className="pd-body-text">{project.problemStatement}</p>
          </section>
        )}

        {project.architecture && project.architecture.length > 0 && (
          <section className="pd-section">
            <span className="pd-label">ARCHITECTURE</span>
            <ul className="pd-list">
              {project.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {project.implementation && project.implementation.length > 0 && (
          <section className="pd-section">
            <span className="pd-label">IMPLEMENTATION &amp; WORKFLOW</span>
            <ul className="pd-list">
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {project.keyFindings && project.keyFindings.length > 0 && (
          <section className="pd-section">
            <span className="pd-label">KEY FINDINGS &amp; TAKEAWAYS</span>
            <ul className="pd-list">
              {project.keyFindings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {project.terminalExample && (
          <section className="pd-section">
            <span className="pd-label">LAB QUERY REFERENCE</span>
            <div className="pd-terminal">
              <div className="pd-terminal-header">
                <Terminal size={14} aria-hidden="true" />
                <span>{project.terminalExample.title}</span>
              </div>
              <pre>
                <code>{project.terminalExample.command}</code>
              </pre>
            </div>
          </section>
        )}

        <section className="pd-section">
          <span className="pd-label">KEY CAPABILITIES &amp; HIGHLIGHTS</span>
          <ul className="pd-list">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <section className="pd-section">
          <span className="pd-label">TECHNOLOGIES &amp; TOOLS</span>
          <div className="pd-technologies">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
