export default function StopsPage() {
  return (
    <div>
      {/* Hero Section with Parallax Effect */}
      <section className="stops-hero">
        <div className="container">
          <div className="stops-hero-content">
            <div className="stops-hero-badge">
              <span>4 Destinations</span>
              <div className="badge-glow"></div>
            </div>

            <h1 className="stops-hero-title">
              <span className="title-line">Here is</span>
              <span className="title-line title-accent">the collection</span>
            </h1>

            <p className="stops-hero-subtitle">
              Discover abandoned worlds frozen in time, where stories of the past echo through empty corridors and forgotten dreams.
            </p>

            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">4</div>
                <div className="stat-label">Countries</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3</div>
                <div className="stat-label">Continents</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">∞</div>
                <div className="stat-label">Stories</div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="floating-elements">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
        </div>
      </section>

      {/* Featured Stops Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Featured Stops
            </h2>
            <p className="section-subtitle">
              Explore these unique destinations that tell stories of abandonment, tragedy, and human resilience.
            </p>
          </div>

          <div className="grid grid-cols-1 grid-md-2 grid-xl-4">
            <a href="/stops/island-of-the-dolls" className="card">
              <div className="card-image">
                <img src="/images_presentation/freaky/hq720.jpg" alt="Island of the Dolls" />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">
                    The Island of the Dolls (Mexico)
                  </h3>
                  <div className="card-badge">
                    Mexico
                  </div>
                </div>
                <ul className="card-list">
                  <li>Dolls hanging from trees</li>
                  <li>Legend of a drowned girl</li>
                  <li>Creepy yet absurd</li>
                </ul>
              </div>
            </a>

            <a href="/stops/craco" className="card">
              <div className="card-image">
                <img src="/images_presentation/craco/craco-italie-village-abandonne-1.jpg" alt="Craco ghost town" />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">
                    Craco (Italy)
                  </h3>
                  <div className="card-badge">
                    Italy
                  </div>
                </div>
                <ul className="card-list">
                  <li>Medieval ghost town</li>
                  <li>Abandoned after landslides</li>
                  <li>Silent ruins</li>
                </ul>
              </div>
            </a>

            <a href="/stops/hashima" className="card">
              <div className="card-image">
                <img src="/images_presentation/nagasaki/Battle-Ship_Island_Nagasaki_Japan.jpg" alt="Hashima Island battleship island" />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">
                    Hashima Island (Japan)
                  </h3>
                  <div className="card-badge">
                    Japan
                  </div>
                </div>
                <ul className="card-list">
                  <li>Battleship Island</li>
                  <li>Once full of miners</li>
                  <li>Post-apocalyptic ruins</li>
                </ul>
              </div>
            </a>

            <a href="/stops/pyramiden" className="card">
              <div className="card-image">
                <img src="/images_presentation/URSS/DSC09179.jpg" alt="Pyramiden Soviet ghost town" />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">
                    Pyramiden (Svalbard, Norway)
                  </h3>
                  <div className="card-badge">
                    Norway
                  </div>
                </div>
                <ul className="card-list">
                  <li>Soviet Arctic town</li>
                  <li>Statue of Lenin</li>
                  <li>Frozen in time</li>
                </ul>
              </div>
            </a>
          </div>
        </div>
      </section>


    </div>
  )
}