import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, ExternalLink, Shield } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../data/projects";
import { applyPageSeo } from "../utils/seo";
import "../styles/projectPage.css";

type ProjectFilter = "all" | "security" | "software";

export default function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  useEffect(() => {
    applyPageSeo({
      title: "Projects & Security Labs | Biozid Bhuiyan Tonoy",
      description:
        "Cybersecurity platforms, SIEM monitoring labs, and software engineering projects by Biozid Bhuiyan Tonoy.",
      path: "/projects",
      type: "website",
    });
  }, []);

  const securityCount = projects.filter((p) => p.kind !== "software").length;
  const softwareCount = projects.filter((p) => p.kind === "software").length;

  const filteredProjects = projects.filter((project) => {
    if (filter === "security") return project.kind !== "software";
    if (filter === "software") return project.kind === "software";
    return true;
  });

  return (
    <section className="section projects-page">
      <div className="container">
        <div className="section-heading">
          <span className="section-eyebrow">PROJECTS &amp; LABS</span>

          <h1>Security work &amp; engineering archive.</h1>

          <p>
            Cybersecurity platforms, SIEM monitoring, and virtual lab
            investigations—alongside my foundational full-stack and frontend
            software projects.
          </p>
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={`filter-tab ${filter === "all" ? "filter-tab-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({projects.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === "security"}
            className={`filter-tab ${filter === "security" ? "filter-tab-active" : ""}`}
            onClick={() => setFilter("security")}
          >
            Cybersecurity &amp; Labs ({securityCount})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === "software"}
            className={`filter-tab ${filter === "software" ? "filter-tab-active" : ""}`}
            onClick={() => setFilter("software")}
          >
            Software Engineering ({softwareCount})
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-card" key={project.slug}>
              <div className="project-card-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="project-card-content">
                <div className="project-card-meta">
                  <span className="project-label">{project.category}</span>
                  <span
                    className={`project-kind-badge project-kind-${project.kind}`}
                  >
                    <Shield size={12} aria-hidden="true" />
                    {project.kindLabel}
                  </span>
                </div>

                <h2>{project.title}</h2>

                <p>{project.shortDescription}</p>

                <div className="technology-list">
                  {project.technologies.slice(0, 6).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="project-case-study"
                  >
                    View case study
                    <ArrowUpRight size={17} />
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Code2 size={17} />
                      GitHub
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
