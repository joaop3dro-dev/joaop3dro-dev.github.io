function ExternalLink({ action }) {
  return (
    <a
      className={action.primary ? 'button button-primary' : 'button button-secondary'}
      href={action.href}
      target="_blank"
      rel="noreferrer"
      aria-label={action.ariaLabel}
    >
      {action.label}
      <span aria-hidden="true">↗</span>
    </a>
  )
}

function VenduraVisual({ visual }) {
  return (
    <div className="vendura-visual" aria-label={visual.label} role="img">
      <div className="visual-topline">
        <span>{visual.title}</span>
        <span className="status-dot">{visual.status}</span>
      </div>
      <div className="order-summary">
        <div className="order-line">
          <span>{visual.cart}</span>
          <strong>{visual.cartValue}</strong>
        </div>
        <div className="order-track" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <ul>
          {visual.checks.map((check) => (
            <li key={check}>
              <span aria-hidden="true">✓</span>
              {check}
            </li>
          ))}
        </ul>
        <div className="order-total">
          <span>{visual.resultLabel}</span>
          <strong>{visual.result}</strong>
        </div>
      </div>
    </div>
  )
}

function SelvaVisual({ visual }) {
  return (
    <div className="selva-visual" aria-label={visual.label} role="img">
      <div className="selva-nav">
        <strong>{visual.brand}</strong>
        <span>{visual.navAction}</span>
      </div>
      <div className="selva-hero">
        <p>{visual.kicker}</p>
        <strong>{visual.headline}</strong>
        <span>{visual.support}</span>
      </div>
      <div className="selva-origins">
        {visual.origins.map((origin) => (
          <span key={origin}>{origin}</span>
        ))}
      </div>
    </div>
  )
}

export default function CaseStudy({ project, index, labels }) {
  const isVendura = project.visual.type === 'vendura'

  return (
    <article className={`case-study ${index % 2 === 1 ? 'case-study-reverse' : ''}`}>
      <div className="case-visual-wrap">
        {isVendura ? <VenduraVisual visual={project.visual} /> : <SelvaVisual visual={project.visual} />}
      </div>

      <div className="case-content">
        <div className="case-meta">
          <span>0{index + 1}</span>
          <span>{project.type}</span>
          <span>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="case-summary">{project.summary}</p>

        <div className="case-facts">
          <div>
            <h4>{labels.context}</h4>
            <p>{project.context}</p>
          </div>
          <div>
            <h4>{labels.responsibility}</h4>
            <p>{project.responsibility}</p>
          </div>
        </div>

        <div className="case-decisions">
          <h4>{labels.outcomes}</h4>
          <ul>
            {project.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>

        <div className="case-limit">
          <strong>{labels.currentState}</strong>
          <span>{project.currentState}</span>
        </div>

        <div className="case-technical">
          <span>{labels.technical}</span>
          <ul aria-label={labels.technical}>
            {project.technical.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="button-row case-actions">
          {project.actions.map((action) => (
            <ExternalLink key={action.label} action={action} />
          ))}
        </div>
      </div>
    </article>
  )
}
