export default function Footer({ copy }) {
  return (
    <footer className="site-footer">
      <div className="page-frame footer-inner">
        <span>{copy.copyright}</span>
        <span>{copy.statement}</span>
        <a href="#top">{copy.backToTop}</a>
      </div>
    </footer>
  )
}
