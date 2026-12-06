import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { RESEARCH_IMAGES } from '../data/media.js'
import { ResearchIcon } from './DivisionIcon.jsx'

export default function ResearchSpotlight({ areas, onNavigate }) {
  const [index, setIndex] = useState(0)
  const listRef = useRef(null)
  const area = areas[index]
  const photo = RESEARCH_IMAGES[area.title]

  const select = (next, focus = false) => {
    const wrapped = (next + areas.length) % areas.length
    setIndex(wrapped)
    if (focus) {
      const buttons = listRef.current?.querySelectorAll('button')
      buttons?.[wrapped]?.focus()
    }
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      select(index + 1, true)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      select(index - 1, true)
    }
  }

  const go = (event) => {
    event.preventDefault()
    onNavigate('/research')
  }

  return (
    <div className="spotlight">
      <div className="spotlight-stage">
        <img key={area.title} src={photo.src} alt={photo.alt} width={1200} height={675} />
        <div className="spotlight-caption">
          <span className="spotlight-index">{String(index + 1).padStart(2, '0')}</span>
          <h3>{area.title}</h3>
          <p>{area.description}</p>
          <a href="#/research" className="text-link" onClick={go}>
            Explore Research <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <div
        className="spotlight-list"
        role="listbox"
        aria-label="Research focus areas"
        aria-activedescendant={`research-option-${index}`}
        ref={listRef}
        onKeyDown={onKeyDown}
      >
        {areas.map((item, itemIndex) => {
          const selected = itemIndex === index
          return (
            <button
              key={item.title}
              id={`research-option-${itemIndex}`}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={selected ? 'is-active' : ''}
              onClick={() => select(itemIndex)}
              onMouseEnter={() => select(itemIndex)}
            >
              <span className="spotlight-list-icon">
                <ResearchIcon index={itemIndex} size={16} />
              </span>
              <span>{item.title}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
