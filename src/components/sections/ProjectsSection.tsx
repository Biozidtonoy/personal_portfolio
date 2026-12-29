import { ArrowUpRight, ExternalLink, Shield } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../../data/projects";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/homePageProjectSection.css";

export default function ProjectsSection() {
  const securityProjects = projects.filter((project) => project.kind !== "software");

  return (
    <section id="projects" className="section home-projects">
      <div className="container">
        <SectionHeading
          eyebrow="SECURITY PROJECTS & LABS"
          title="Cybersecurity platforms & hands-on labs."
          description="Prioritized security engineering, SIEM monitoring, and Windows log collection work. Full-stack software projects remain accessible in the archive."
        />

        <div className="home-projects-list">
          {securityProjects.map((project, index) => (
            <article className="home-project" key={project.slug}>
              <div className="home-project-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="home-project-content">
                <div className="home-project-meta">
                  <span className="home-project-label">{project.category}</span>
                  <span
                    className={`project-kind-badge project-kind-${project.kind}`}
                  >
                    <Shield size={12} aria-hidden="true" />
                    {project.kindLabel}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.shortDescription}</p>

                <div className="home-project-technologies">
                  {project.technologies.slice(0, 6).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="home-project-actions">
                  <Link to={`/projects/${project.slug}`}>
                    View case study
                    <ArrowUpRight size={17} />
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="home-projects-more">
          <Link to="/projects">
            View all projects &amp; software archive
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
