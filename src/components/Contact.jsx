export default function Contact({ copy, contacts }) {
  return (
    <section id="contact" className="contact-section section-light" aria-labelledby="contact-title">
      <div className="page-frame contact-grid">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="contact-title">{copy.title}</h2>
          <p>{copy.paragraph}</p>
        </div>
        <div className="contact-actions">
          <a className="contact-link" href={`mailto:${contacts.email}`}>
            <span>{copy.emailLabel}</span>
            <strong>{contacts.email}</strong>
          </a>
          <a
            className="contact-link"
            href={contacts.github}
            target="_blank"
            rel="noreferrer"
            aria-label={copy.githubAriaLabel}
          >
            <span>{copy.githubLabel}</span>
            <strong>
              {contacts.githubHandle} <span aria-hidden="true">↗</span>
            </strong>
          </a>
        </div>
      </div>
    </section>
  )
}
