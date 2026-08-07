export default function Capabilities({ copy }) {
  return (
    <section id="capabilities" className="capabilities-section section-light" aria-labelledby="capabilities-title">
      <div className="page-frame">
        <div className="section-heading capabilities-heading">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="capabilities-title">{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>
        <div className="capability-grid">
          {copy.groups.map((group, index) => (
            <article key={group.title} className="capability-group">
              <span className="capability-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <small>{group.technical}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
