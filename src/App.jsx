import { useEffect, useState } from 'react'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Contact from './components/Contact'
import DecisionSection from './components/DecisionSection'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductFlow from './components/ProductFlow'
import SelectedWork from './components/SelectedWork'
import { contactValues, translations } from './data/content'

function setMetaContent(selector, content) {
  const element = document.querySelector(selector)
  if (element) element.setAttribute('content', content)
}

function App() {
  const [language, setLanguage] = useState('pt')
  const copy = translations[language]

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = copy.meta.title
    setMetaContent('meta[name="description"]', copy.meta.description)
    setMetaContent('meta[property="og:title"]', copy.meta.title)
    setMetaContent('meta[property="og:description"]', copy.meta.description)
    setMetaContent('meta[property="og:site_name"]', copy.meta.siteName)
    setMetaContent('meta[property="og:locale"]', language === 'pt' ? 'pt_BR' : 'en_US')
    setMetaContent('meta[name="twitter:title"]', copy.meta.title)
    setMetaContent('meta[name="twitter:description"]', copy.meta.description)
  }, [copy.meta, language])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {copy.accessibility.skipToContent}
      </a>
      <Header
        copy={copy}
        language={language}
        onLanguageChange={() => setLanguage((current) => (current === 'pt' ? 'en' : 'pt'))}
      />
      <main id="main-content">
        <Hero copy={copy.hero} email={contactValues.email} />
        <ProductFlow copy={copy.flow} />
        <SelectedWork copy={copy.work} />
        <DecisionSection copy={copy.decisions} />
        <Capabilities copy={copy.capabilities} />
        <About copy={copy.about} />
        <Contact copy={copy.contact} contacts={contactValues} />
      </main>
      <Footer copy={copy.footer} />
    </div>
  )
}

export default App
