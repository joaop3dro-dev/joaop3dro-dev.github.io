import CaseStudy from './CaseStudy'

export default function SelectedWork({ copy }) {
  return (
    <section id="work" className="work-section section-light" aria-labelledby="work-title">
      <div className="page-frame">
        <div className="section-heading work-heading">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="work-title">{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>
        <div className="case-study-list">
          {copy.projects.map((project, index) => (
            <CaseStudy key={project.title} project={project} index={index} labels={copy.labels} />
          ))}
        </div>
      </div>
    </section>
  )
}
