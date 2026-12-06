import { ArrowRight } from 'lucide-react'

export default function PhotoCard({
  image,
  alt,
  title,
  summary,
  href,
  onNavigate,
  icon,
  badge,
  badgeTone,
  points,
  linkLabel,
  tone = 'light',
  compact = false,
}) {
  const className = `photo-card${tone === 'dark' ? ' dark' : ''}${compact ? ' compact' : ''}`

  const inner = (
    <>
      <div className="photo-card-visual">
        <img
          src={image}
          alt={alt}
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
        />
        <div className="photo-card-shade" aria-hidden="true" />
        <div className="photo-card-overlay">
          {icon ? <span className="photo-card-icon">{icon}</span> : <span />}
          {badge ? <span className={`status-badge ${badgeTone || ''}`}>{badge}</span> : null}
        </div>
      </div>
      <div className="photo-card-body">
        <h3>{title}</h3>
        {summary ? <p>{summary}</p> : null}
        {points?.length ? (
          <ul className="mini-bullets">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : null}
        {href && linkLabel ? (
          <span className="text-link">
            {linkLabel} <ArrowRight size={14} />
          </span>
        ) : null}
      </div>
    </>
  )

  if (href) {
    return (
      <a
        href={`#${href}`}
        className={className}
        onClick={(e) => {
          e.preventDefault()
          onNavigate(href)
        }}
      >
        {inner}
      </a>
    )
  }

  return <article className={className}>{inner}</article>
}
