import { ArrowRight, Calendar, Info } from 'lucide-react'
import { NEWS_INSIGHTS } from '../data/siteContent.js'

export default function NewsPage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">{NEWS_INSIGHTS.eyebrow}</span>
          <h1>{NEWS_INSIGHTS.title}</h1>
          <p className="page-hero-lead">{NEWS_INSIGHTS.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="news-cards-grid">
            {NEWS_INSIGHTS.items.map((item) => (
              <article key={item.title} className="news-article-card">
                <div className="news-article-meta">
                  <span className="tag-pill">{item.category}</span>
                  <span className="news-date">
                    <Calendar size={14} /> {item.date}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <a
                  href={`#${item.link}`}
                  className="text-link"
                  onClick={(e) => go(e, item.link)}
                >
                  {item.linkLabel} <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>

          <div className="notice-banner" style={{ marginTop: 32 }}>
            <Info size={18} />
            <p>{NEWS_INSIGHTS.archiveNote}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
