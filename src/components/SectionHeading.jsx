import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, highlight, description, centered = false }) {
  return (
    <Reveal className={`section-heading ${centered ? 'text-center' : ''}`}>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title} {highlight && <span className="gradient-text">{highlight}</span>}</h2>
      {description && <p>{description}</p>}
    </Reveal>
  )
}
