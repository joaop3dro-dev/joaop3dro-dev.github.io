export default function About({ copy }) {
  return (
    <section id="about" className="about-section section-dark" aria-labelledby="about-title">
      <div className="page-frame about-grid">
        <div className="section-heading">
          <p className="eyebrow eyebrow-blue">{copy.eyebrow}</p>
          <h2 id="about-title">{copy.title}</h2>
        </div>
        <div className="about-copy">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul>
            {copy.principles.map((principle) => (
              <li key={principle.title}>
                <strong>{principle.title}</strong>
                <span>{principle.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
