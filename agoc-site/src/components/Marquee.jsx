import { DIVISIONS, RESEARCH } from '../data/siteContent.js'

const LABELS = [
  ...DIVISIONS.map((division) => division.title),
  ...RESEARCH.focusAreas.map((area) => area.title),
]

export default function Marquee() {
  const loop = [LABELS, LABELS]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((labels, copy) => (
          <div className="marquee-group" key={copy}>
            {labels.map((label) => (
              <span className="marquee-item" key={`${copy}-${label}`}>
                <span className="marquee-dot" />
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
