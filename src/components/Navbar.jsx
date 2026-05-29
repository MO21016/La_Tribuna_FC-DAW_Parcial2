function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <svg className="navbar-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/>
            <path d="M2 12h20"/>
          </svg>
          <span className="navbar-title">La Tribuna FC</span>
        </div>
        <a className="navbar-tag" href="https://www.thesportsdb.com/" target="_blank" rel="noreferrer">
          TheSportsDB API
        </a>
      </div>
    </nav>
  )
}

export default Navbar