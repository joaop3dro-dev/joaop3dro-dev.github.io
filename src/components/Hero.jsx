export default function Hero({ copy, email }) {
  return (
    <section id="top" className="hero-section section-light">
      <div className="page-frame hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="hero-lead">{copy.support}</p>
          <p className="hero-note">{copy.note}</p>
          <div className="button-row">
            <a className="button button-primary" href="#work">
              {copy.primaryAction}
            </a>
            <a className="button button-secondary" href={`mailto:${email}`}>
              {copy.secondaryAction}
            </a>
          </div>
        </div>

        <aside className="hero-index" aria-label={copy.indexLabel}>
          <div className="hero-index-heading">
            <span className="index-number">02</span>
            <span>{copy.indexTitle}</span>
          </div>
          <ol>
            {copy.projects.map((project, index) => (
              <li key={project.name}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{project.name}</strong>
                  <small>{project.description}</small>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  )
}
