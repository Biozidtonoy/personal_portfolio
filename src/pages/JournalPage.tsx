import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Calendar, Clock, Search, Tag, X } from "lucide-react";
import { Link } from "react-router";
import { articles } from "../data/articles";
import { applyPageSeo } from "../utils/seo";
import "../styles/journal.css";

export default function JournalPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    applyPageSeo({
      title: "Security Journal | Biozid Bhuiyan Tonoy",
      description:
        "Technical cybersecurity articles covering SIEM engineering, Wazuh monitoring, Windows Event Log collection, and endpoint security.",
      path: "/journal",
      type: "website",
    });
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    []
  );

  const allTags = useMemo(
    () => Array.from(new Set(articles.flatMap((a) => a.tags))),
    []
  );

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesTag =
        !selectedTag || article.tags.includes(selectedTag);
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.shortDescription.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTag && matchesQuery;
    });
  }, [query, selectedCategory, selectedTag]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setSelectedTag(null);
  };

  return (
    <section className="section journal-page">
      <div className="container">
        <div className="section-heading">
          <span className="section-eyebrow">SECURITY JOURNAL</span>
          <h1>Technical notes, labs &amp; security writing.</h1>
          <p>
            Documenting hands-on SIEM builds, log collection labs, monitoring
            workflows, and foundational security concepts.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="journal-controls">
          <div className="journal-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles by title, topic, or tag..."
              aria-label="Search journal articles"
            />
            {query && (
              <button
                type="button"
                className="journal-search-clear"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="project-filters" role="tablist" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${
                  selectedCategory === category ? "filter-tab-active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="journal-tag-bar" aria-label="Filter by tag">
            <span className="journal-tag-bar-label">
              <Tag size={13} aria-hidden="true" />
              Tags:
            </span>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`journal-tag-btn ${
                  selectedTag === tag ? "journal-tag-btn-active" : ""
                }`}
                onClick={() =>
                  setSelectedTag((prev) => (prev === tag ? null : tag))
                }
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="journal-empty">
            <p>No articles match your current search or filter criteria.</p>
            <button
              type="button"
              className="button button-secondary"
              onClick={clearFilters}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="journal-list-grid">
            {filteredArticles.map((article) => (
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
                    {article.status === "published" ? "Published" : "Draft Outline"}
                  </span>
                </div>

                <h2>
                  <Link to={`/journal/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="journal-card-subtitle">{article.subtitle}</p>

                <div className="journal-card-tags">
                  {article.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="journal-card-meta">
                  <span>
                    <Calendar size={13} aria-hidden="true" />
                    {article.publishedAt}
                  </span>
                  <span>
                    <Clock size={13} aria-hidden="true" />
                    {article.readingTime}
                  </span>
                  <span className="journal-scope">{article.scopeLabel}</span>
                </div>

                <div className="journal-card-footer">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="journal-read-link"
                  >
                    {article.status === "published"
                      ? "Read full article"
                      : "View draft outline"}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
