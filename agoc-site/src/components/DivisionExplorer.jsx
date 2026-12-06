import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { DIVISIONS } from '../data/siteContent.js'
import { DIVISION_IMAGES } from '../data/media.js'
import { DivisionIcon } from './DivisionIcon.jsx'

function nodeStyle(index, count) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2
  const radius = 38
  return {
    left: `${50 + Math.cos(angle) * radius}%`,
    top: `${50 + Math.sin(angle) * radius}%`,
  }
}

export default function DivisionExplorer({ onNavigate }) {
  const [activeSlug, setActiveSlug] = useState(DIVISIONS[0].slug)
  const active = DIVISIONS.find((division) => division.slug === activeSlug) ?? DIVISIONS[0]
  const photo = DIVISION_IMAGES[active.slug]
  const flagship = active.slug === 'research-development'

  const go = (event) => {
    event.preventDefault()
    onNavigate(`/divisions/${active.slug}`)
  }

  return (
    <div className="explorer">
      <div className="orbit" aria-label="Seven core divisions">
        <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
        <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />
        <div className="orbit-center">
          <strong>AGOC</strong>
          <span>Seven divisions</span>
        </div>
        {DIVISIONS.map((division, index) => {
          const selected = division.slug === active.slug
          return (
            <button
              key={division.slug}
              type="button"
              className={`orbit-node${selected ? ' is-active' : ''}`}
              style={nodeStyle(index, DIVISIONS.length)}
              aria-pressed={selected}
              aria-label={division.title}
              onMouseEnter={() => setActiveSlug(division.slug)}
              onFocus={() => setActiveSlug(division.slug)}
              onClick={() => setActiveSlug(division.slug)}
            >
              <DivisionIcon slug={division.slug} size={18} />
              <span>{division.shortTitle}</span>
            </button>
          )
        })}
      </div>

      <div className="orbit-chips" role="tablist" aria-label="Seven core divisions">
        {DIVISIONS.map((division) => {
          const selected = division.slug === active.slug
          return (
            <button
              key={division.slug}
              type="button"
              role="tab"
              className={selected ? 'is-active' : ''}
              aria-selected={selected}
              onClick={() => setActiveSlug(division.slug)}
            >
              <DivisionIcon slug={division.slug} size={15} />
              {division.shortTitle}
            </button>
          )
        })}
      </div>

      <article className="explorer-panel">
        <div className="explorer-panel-media">
          <img key={active.slug} src={photo.src} alt={photo.alt} width={1200} height={675} />
        </div>
        <div className="explorer-panel-body">
          <span className={`status-badge ${flagship ? 'flagship' : 'future'}`}>{active.status}</span>
          <h3>{active.title}</h3>
          <p>{active.summary}</p>
          <a href={`#/divisions/${active.slug}`} className="text-link" onClick={go}>
            Explore Division <ArrowRight size={14} />
          </a>
        </div>
      </article>
    </div>
  )
}
