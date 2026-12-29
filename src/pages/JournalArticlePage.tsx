import { useEffect } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Info,
  Terminal,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { articles } from "../data/articles";
import { applyPageSeo } from "../utils/seo";
import "../styles/journal.css";

export default function JournalArticlePage() {
  const { slug } = useParams();
  const currentIndex = articles.findIndex(
    (item) => item.slug === slug || (slug ? item.aliases?.includes(slug) : false)
  );
  const article = currentIndex >= 0 ? articles[currentIndex] : undefined;

  useEffect(() => {
    if (!article) {
      applyPageSeo({
        title: "Article Not Found | Security Journal",
        description: "The requested Security Journal article could not be found.",
        path: `/journal/${slug ?? ""}`,
        type: "website",
      });
      return;
    }

    applyPageSeo({
      title: `${article.title} | Security Journal`,
      description: article.shortDescription,
      path: `/journal/${article.slug}`,
      type: "article",
    });
  }, [article, slug]);

  if (!article) {
    return (
      <section className="article-not-found">
        <div className="article-container">
          <span className="section-eyebrow">ERROR 404</span>
          <h1>Article not found.</h1>
          <p>
            The Security Journal article you requested does not exist or has
            been moved.
          </p>
          <Link to="/journal" className="button button-secondary">
            <ArrowLeft size={17} />
            Back to Security Journal
          </Link>
        </div>
      </section>
    );
  }

  const prevArticle =
    currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined;
  const nextArticle =
    currentIndex > 0 ? articles[currentIndex - 1] : undefined;

  const relatedArticles = articles
    .filter(
      (candidate) =>
        candidate.slug !== article.slug &&
        (candidate.category === article.category ||
          candidate.tags.some((tag) => article.tags.includes(tag)))
    )
    .slice(0, 2);

  const tocItems = [
    { id: "introduction", label: "Introduction" },
    { id: "objectives", label: "Problem & Objectives" },
    { id: "environment", label: "Tools & Environment" },
    ...article.steps.map((s) => ({ id: s.id, label: s.heading })),
    { id: "findings", label: "Findings & Analysis" },
    { id: "lessons", label: "Lessons Learned" },
    { id: "references", label: "References" },
  ];

  return (
    <article className="article-page">
      <div className="article-container">
        <Link to="/journal" className="back-link">
          <ArrowLeft size={17} />
          Back to Security Journal
        </Link>

        <header className="article-header">
          <div className="article-meta-top">
            <span className="journal-category">{article.category}</span>
            <span className="journal-scope">{article.scopeLabel}</span>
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

          <h1>{article.title}</h1>
          <p className="article-subtitle">{article.subtitle}</p>

          <div className="article-dates">
            <span>
              <Calendar size={14} aria-hidden="true" />
              Published: {article.publishedAt}
            </span>
            {article.updatedAt && (
              <span>Updated: {article.updatedAt}</span>
            )}
            <span>
              <Clock size={14} aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>

          <div className="article-tags">
            {article.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          {article.status === "draft" && (
            <div className="article-callout callout-note" role="note">
              <AlertCircle size={18} aria-hidden="true" />
              <p>
                This entry is currently a structured draft outline. Full
                technical walkthroughs and verified examples will be added as
                documentation is completed.
              </p>
            </div>
          )}
        </header>

        <div className="article-layout">
          {/* Table of Contents */}
          <aside className="article-toc" aria-label="Table of contents">
            <span className="toc-heading">ON THIS PAGE</span>
            <nav>
              {tocItems.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="article-body">
            <section id="introduction" className="article-section">
              <h2>Introduction</h2>
              {article.introduction.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </section>

            <section id="objectives" className="article-section">
              <h2>Problem Statement &amp; Objectives</h2>
              <p>{article.problemStatement}</p>
              <ul>
                {article.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </section>

            <section id="environment" className="article-section">
              <h2>Tools &amp; Environment</h2>
              <ul>
                {article.toolsAndEnvironment.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </section>

            <section className="article-section">
              <h2>Technical Implementation</h2>
              {article.steps.map((step) => (
                <div key={step.id} id={step.id} className="article-step">
                  <h3>{step.heading}</h3>
                  {step.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}

                  {step.codeBlock && (
                    <div className="article-code-block">
                      <div className="article-code-header">
                        <span className="article-code-title">
                          <Terminal size={14} aria-hidden="true" />
                          {step.codeBlock.title}
                        </span>
                        {step.codeBlock.isIllustrative && (
                          <span className="code-badge">Illustrative</span>
                        )}
                      </div>
                      <pre>
                        <code>{step.codeBlock.code}</code>
                      </pre>
                    </div>
                  )}

                  {step.callout && (
                    <div
                      className={`article-callout callout-${step.callout.type}`}
                      role="note"
                    >
                      <Info size={17} aria-hidden="true" />
                      <p>{step.callout.text}</p>
                    </div>
                  )}
                </div>
              ))}
            </section>

            {article.diagrams && article.diagrams.length > 0 && (
              <section className="article-section">
                <h2>Architecture &amp; Diagrams</h2>
                {article.diagrams.map((diagram) => (
                  <figure key={diagram.title} className="article-diagram">
                    <figcaption className="diagram-title">
                      {diagram.title}
                    </figcaption>
                    {diagram.imageUrl && (
                      <img src={diagram.imageUrl} alt={diagram.title} />
                    )}
                    {diagram.asciiDiagram && (
                      <pre>
                        <code>{diagram.asciiDiagram}</code>
                      </pre>
                    )}
                    <p className="diagram-caption">{diagram.caption}</p>
                  </figure>
                ))}
              </section>
            )}

            <section id="findings" className="article-section">
              <h2>Findings &amp; Analysis</h2>
              <ul>
                {article.findingsAndAnalysis.map((finding) => (
                  <li key={finding}>{finding}</li>
                ))}
              </ul>
            </section>

            <section id="lessons" className="article-section">
              <h2>Lessons Learned</h2>
              <ul>
                {article.lessonsLearned.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </section>

            <section id="references" className="article-section">
              <h2>References &amp; Further Reading</h2>
              <ul className="article-references">
                {article.references.map((ref) => (
                  <li key={ref.label}>
                    {ref.url ? (
                      ref.url.startsWith("/") ? (
                        <Link to={ref.url}>{ref.label}</Link>
                      ) : (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {ref.label}
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )
                    ) : (
                      <span>{ref.label}</span>
                    )}
                    {ref.note && <small> — {ref.note}</small>}
                  </li>
                ))}
              </ul>
            </section>

            {/* Previous / Next Navigation */}
            {(prevArticle || nextArticle) && (
              <nav className="article-pager" aria-label="Article navigation">
                {prevArticle ? (
                  <Link
                    to={`/journal/${prevArticle.slug}`}
                    className="pager-card"
                  >
                    <span className="pager-label">
                      <ArrowLeft size={14} /> Previous
                    </span>
                    <strong>{prevArticle.title}</strong>
                  </Link>
                ) : (
                  <div />
                )}

                {nextArticle && (
                  <Link
                    to={`/journal/${nextArticle.slug}`}
                    className="pager-card pager-card-next"
                  >
                    <span className="pager-label">
                      Next <ArrowRight size={14} />
                    </span>
                    <strong>{nextArticle.title}</strong>
                  </Link>
                )}
              </nav>
            )}

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <section className="article-related">
                <h2>Related Articles</h2>
                <div className="related-grid">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/journal/${rel.slug}`}
                      className="related-card"
                    >
                      <span className="journal-category">{rel.category}</span>
                      <h3>{rel.title}</h3>
                      <p>{rel.shortDescription}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
