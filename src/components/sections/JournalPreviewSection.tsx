import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Link } from "react-router";
import { articles } from "../../data/articles";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/journal.css";

export default function JournalPreviewSection() {
  const latestArticles = articles.slice(0, 3);

  return (
    <section id="journal" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="SECURITY JOURNAL"
          title="Technical notes & lab writeups."
          description="Practical documentation covering SIEM engineering, Windows Event Log collection, Wazuh monitoring, and endpoint security concepts."
        />

        <div className="journal-preview-grid">
          {latestArticles.map((article) => (
            <article className="journal-card" key={article.slug}>
              <div className="journal-card-top">
                <span className="journal-category">{article.category}</span>
                <span
                  className={`status-pill ${
                    article.status === "published"
                      ? "status-learning"
                      : "status-placeholder"
                  }`}
                >
                  {article.status === "published" ? "Published" : "Draft"}
                </span>
              </div>

              <h3>
                <Link to={`/journal/${article.slug}`}>{article.title}</Link>
              </h3>

              <p className="journal-card-desc">{article.shortDescription}</p>

              <div className="journal-card-meta">
                <span>
                  <Calendar size={13} aria-hidden="true" />
                  {article.publishedAt}
                </span>
                <span>
                  <Clock size={13} aria-hidden="true" />
                  {article.readingTime}
                </span>
              </div>

              <div className="journal-card-footer">
                <Link
                  to={`/journal/${article.slug}`}
                  className="journal-read-link"
                >
                  Read article
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="home-projects-more">
          <Link to="/journal">
            Explore full Security Journal ({articles.length})
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
