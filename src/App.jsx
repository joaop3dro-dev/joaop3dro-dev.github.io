import { useEffect, useState } from 'react'
import ProjectCard from './components/ProjectCard'
import { translations } from './data/content'

const contactValues = {
  email: 'joaopedrodacruz.dev@gmail.com',
  github: 'https://github.com/joaop3dro-dev',
}

function App() {
  const [language, setLanguage] = useState('pt')
  const copy = translations[language]
  const featuredProject = copy.projects.items.find((project) => project.previewUrl)
  const standardProjects = copy.projects.items.filter((project) => !project.previewUrl)

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = copy.metaTitle
  }, [language, copy.metaTitle])

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <a href="#topo" className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-950">
            João Pedro
          </a>

          <div className="flex items-center gap-3">
            <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
              <a className="transition hover:text-slate-950" href="#atuacao">
                {language === 'pt' ? 'Atuação técnica' : 'Technical approach'}
              </a>
              <a className="transition hover:text-slate-950" href="#tecnologias">
                {language === 'pt' ? 'Tecnologias' : 'Technologies'}
              </a>
              <a className="transition hover:text-slate-950" href="#projetos">
                {language === 'pt' ? 'Projetos' : 'Projects'}
              </a>
              <a className="transition hover:text-slate-950" href="#contato">
                {language === 'pt' ? 'Contato' : 'Contact'}
              </a>
            </nav>

            <button
              type="button"
              onClick={() => setLanguage((current) => (current === 'pt' ? 'en' : 'pt'))}
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              aria-label={language === 'pt' ? 'Switch to English' : 'Mudar para português'}
            >
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
          </div>
        </header>

        <main id="topo" className="flex-1">
          <section className="grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
                {copy.hero.tag}
              </p>
              <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                {copy.hero.title}
                <span className="mt-2 block text-4xl text-slate-700 sm:text-5xl lg:text-6xl">
                  {copy.hero.subtitle}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                {copy.hero.paragraph1}
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                {copy.hero.paragraph2}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projetos"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  {copy.hero.ctaProjects}
                </a>
                <a
                  href={`mailto:${contactValues.email}`}
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  {copy.hero.ctaContact}
                </a>
              </div>
            </div>

            <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.22)]">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                    {copy.summary.title}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">{copy.summary.subtitle}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  {copy.summary.cards.map((item) => (
                    <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-lg font-semibold text-slate-950">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </section>

          <section id="atuacao" className="border-t border-slate-200 py-16">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                  {language === 'pt' ? 'Atuação técnica' : 'Technical approach'}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                  {copy.technical.title}
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {copy.technical.cards.map((area) => (
                  <article key={area.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950">{area.title}</h3>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                      {area.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="tecnologias" className="border-t border-slate-200 py-16">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                  {language === 'pt' ? 'Tecnologias' : 'Technologies'}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                  {copy.technologies.title}
                </h2>
                <p className="mt-3 text-base leading-8 text-slate-600">{copy.technologies.subtitle}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {copy.technologies.groups.map((group) => (
                  <article key={group.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950">{group.title}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            id="sobre"
            className="grid gap-6 border-t border-slate-200 py-16 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Sobre</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                {copy.about.title}
              </h2>
            </div>
            <div className="space-y-4 text-base leading-8 text-slate-600">
              <p>{copy.about.paragraph1}</p>
              <p>{copy.about.paragraph2}</p>
            </div>
          </section>

          <section id="projetos" className="border-t border-slate-200 py-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Projetos</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                  {language === 'pt'
                    ? 'Projetos com backend, autenticação e integração real.'
                    : 'Projects with backend, authentication, and real integration.'}
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-600">{copy.projects.intro}</p>
            </div>

            <div className="mt-8 space-y-5">
              {featuredProject ? <ProjectCard project={featuredProject} featured /> : null}

              <div className="grid gap-5 md:grid-cols-2">
                {standardProjects.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
              </div>
            </div>
          </section>

          <section id="contato" className="border-t border-slate-200 py-16">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.2)] sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Contato</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                    {copy.contact.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">{copy.contact.paragraph}</p>
                </div>

                <div className="space-y-3">
                  <a
                    href={`mailto:${contactValues.email}`}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm transition hover:border-slate-300 hover:bg-white"
                  >
                    <span className="text-slate-500">{copy.contacts.email}</span>
                    <span className="font-medium text-slate-900">{contactValues.email}</span>
                  </a>
                  <a
                    href={contactValues.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm transition hover:border-slate-300 hover:bg-white"
                  >
                    <span className="text-slate-500">{copy.contacts.github}</span>
                    <span className="font-medium text-slate-900">joaop3dro-dev</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <footer className="border-t border-slate-200 bg-slate-50 text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 p-6 text-sm sm:flex-row">
          <span>© {new Date().getFullYear()} João Pedro</span>
          <span>{copy.footer}</span>
        </div>
      </footer>
    </div>
  )
}

export default App
