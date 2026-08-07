import { useState } from 'react'

export default function DecisionSection({ copy }) {
  const [activeDecision, setActiveDecision] = useState(0)
  const decision = copy.items[activeDecision]

  return (
    <section id="decisions" className="decision-section section-blue" aria-labelledby="decision-title">
      <div className="page-frame">
        <div className="section-heading decision-heading">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="decision-title">{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>

        <div className="decision-layout">
          <div className="decision-tabs" role="group" aria-label={copy.navigationLabel}>
            {copy.items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={index === activeDecision ? 'decision-tab is-active' : 'decision-tab'}
                aria-pressed={index === activeDecision}
                aria-label={`${copy.decisionAriaPrefix} ${item.title}`}
                onClick={() => setActiveDecision(index)}
              >
                <span>0{index + 1}</span>
                {item.title}
              </button>
            ))}
          </div>

          <div className="decision-detail" aria-live="polite">
            <p className="decision-project">{decision.project}</p>
            <h3>{decision.title}</h3>
            <dl>
              <div>
                <dt>{copy.labels.problem}</dt>
                <dd>{decision.problem}</dd>
              </div>
              <div>
                <dt>{copy.labels.decision}</dt>
                <dd>{decision.choice}</dd>
              </div>
              <div>
                <dt>{copy.labels.reason}</dt>
                <dd>{decision.reason}</dd>
              </div>
              <div>
                <dt>{copy.labels.result}</dt>
                <dd>{decision.result}</dd>
              </div>
            </dl>
            <p className="decision-technical">
              <span>{copy.labels.technical}</span>
              {decision.technical}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
