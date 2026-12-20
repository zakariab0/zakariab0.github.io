export default function Footer() {
  return (
    <footer className="site-footer">
      <div><p>Have something in mind?</p><a className="footer-email" href="mailto:bounouzakaria@outlook.com">Let&apos;s make it real. <span aria-hidden="true">↗</span></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Zakaria Bounou</span><div><a href="https://github.com/zakariab0" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/zakariabounou" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="#top">Back to top ↑</a></div></div>
    </footer>
  );
}
