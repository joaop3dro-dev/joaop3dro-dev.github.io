export default function LanguageToggle({ language, label, onChange }) {
  return (
    <button className="language-toggle" type="button" onClick={onChange} aria-label={label}>
      <span aria-hidden="true">{language === 'pt' ? 'EN' : 'PT'}</span>
    </button>
  )
}
