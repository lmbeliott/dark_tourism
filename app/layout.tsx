import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Dark Tourism Journey — From Creepy to Frozen Time',
    template: '%s | Dark Tourism Journey'
  },
  description: 'A four-stop journey through unusual dark tourism: from creepy dolls to frozen Soviet dreams.',
  keywords: ['dark tourism', 'travel', 'photography', 'abandoned places', 'history'],
  authors: [{ name: 'Dark Tourism Journey' }],
  creator: 'Dark Tourism Journey',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <header>
          <div className="container">
            <div className="header-content">
              <a href="/" className="logo">
                Dark Tourism Exploration
              </a>

              <nav>
                <a href="/">Home</a>
              </nav>
            </div>
          </div>
        </header>

        <main id="main-content">
          {children}
        </main>

        <footer>
          <div className="container">
            <div className="footer-content">
              <div className="footer-grid">
                <div className="footer-section">
                  <h3>About</h3>
                  <p>
                    A journey through unusual dark tourism destinations, from creepy dolls to frozen Soviet dreams.
                  </p>
                </div>

                <div className="footer-section">
                  <h3>Links</h3>
                  <ul>
                    <li>
                      <a href="/stops">Browse Stops</a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="footer-bottom">
                <p>
                  © 2025 Dark Tourism Journey. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}