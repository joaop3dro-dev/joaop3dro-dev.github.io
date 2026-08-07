import { useState } from 'react'

export default function ProductFlow({ copy }) {
  const [activeStep, setActiveStep] = useState(0)
  const active = copy.steps[activeStep]

  return (
    <section id="process" className="flow-section section-dark" aria-labelledby="flow-title">
      <div className="page-frame">
        <div className="section-heading flow-heading">
          <p className="eyebrow eyebrow-blue">{copy.eyebrow}</p>
          <h2 id="flow-title">{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>

        <div className="flow-layout">
          <div className="flow-steps" role="group" aria-label={copy.navigationLabel}>
            {copy.steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                className={index === activeStep ? 'flow-step is-active' : 'flow-step'}
                aria-pressed={index === activeStep}
                aria-label={`${copy.stepAriaPrefix} ${step.title}`}
                onClick={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
              >
                <span className="flow-step-number">0{index + 1}</span>
                <span>{step.title}</span>
              </button>
            ))}
          </div>

          <div className="flow-detail" aria-live="polite">
            <p className="detail-kicker">{active.kicker}</p>
            <h3>{active.heading}</h3>
            <p>{active.description}</p>
            <div className="detail-proof">
              <span>{copy.proofLabel}</span>
              <strong>{active.proof}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
