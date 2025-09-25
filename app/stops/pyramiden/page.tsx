'use client'

import Link from 'next/link'

export default function PyramidenPage() {
  const images = [
    '/images_presentation/URSS/DSC09179.jpg',
    '/images_presentation/URSS/téléchargement (3).jpg',
    '/images_presentation/URSS/téléchargement (4).jpg',
    '/images_presentation/URSS/view-on-the-settlement.jpg'
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="stops-hero" style={{padding: '4rem 0 6rem'}}>
        <div className="container">
          <div className="stops-hero-content">
            <div className="stops-hero-badge">
              <span>Svalbard, Norway</span>
              <div className="badge-glow"></div>
            </div>

            <h1 className="stops-hero-title">
              <span className="title-line">Pyramiden</span>
              <span className="title-line title-accent">Soviet Town</span>
            </h1>

          </div>
        </div>

        {/* Floating Elements */}
        <div className="floating-elements">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="section" style={{padding: '3rem 0'}}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 grid-md-2" style={{gap: '1.5rem'}}>
            {images.map((image, index) => (
              <div key={index} className="destination-card" style={{borderRadius: '1rem', overflow: 'hidden'}}>
                <div className="card-background" style={{height: '300px'}}>
                  <div className="card-image-placeholder" style={{height: '100%'}}>
                    <img src={image} alt={`Pyramiden ${index + 1}`} style={{width: '100%', height: '100%', objectFit: 'contain', background: 'var(--muted)'}} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Back Button */}
      <Link href="/stops" className="floating-back-button">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{width: '20px', height: '20px'}}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </Link>
    </div>
  )
}