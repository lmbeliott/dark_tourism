export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Dark Tourism Journey
            </h1>

            <div className="hero-subtitle">
              A four-stop journey through unusual dark tourism: from creepy dolls to frozen Soviet dreams.
            </div>

            <div className="hero-buttons">
              <a href="/stops" className="btn btn-primary">
                Discover
                <svg className="ml-2" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{marginLeft: '0.5rem'}}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}