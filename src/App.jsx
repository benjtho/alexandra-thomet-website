import { useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'

function HomePage() {
  useEffect(() => {
    // Initialize Calendly widget after component mounts
    const initCalendly = () => {
      const container = document.getElementById('calendly-embed')
      if (window.Calendly && container && !container.hasChildNodes()) {
        window.Calendly.initInlineWidget({
          url: 'https://calendly.com/alexandrathomet',
          parentElement: container,
        })
      }
    }

    // Check if Calendly is already loaded
    if (window.Calendly) {
      initCalendly()
    } else {
      // Wait for script to load
      const checkCalendly = setInterval(() => {
        if (window.Calendly) {
          clearInterval(checkCalendly)
          initCalendly()
        }
      }, 100)

      // Cleanup
      return () => clearInterval(checkCalendly)
    }
  }, [])
  return (
    <>
      {/* HEADER */}
      <header>
        <div className="container">
          <nav>
            <Link to="/" className="logo">
              <span className="logo-text">Alexandra Thomet</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-background">
          <img src="/back_1.jpg" alt="" className="hero-bg-image" />
        </div>
      </section>

      {/* CTA BUTTONS */}
      <section className="cta-section">
        <a href="#calendly" className="btn">Termin vereinbaren</a>
        <a href="#expressfrage" className="btn">Expressfrage</a>
      </section>

      {/* ABOUT */}
      <section className="section-padding">
        <div className="container">
          <div className="about-grid">
            <div className="about-img-wrapper">
              <img src="/alextho.png" alt="Alexandra Thomet" />
            </div>
            <div className="about-text">
              <h2>Über Mich</h2>
              <p>Geboren und aufgewachsen bin ich in Thun (Schweiz). Seit früher Kindheit darf ich liebevollen Kontakt mit den lichtvollen Wesen aus der spirituellen Welt pflegen.</p>
              <p>Eine intensive, weitreichende Ausbildungszeit und Lebenserfahrung bestärkte und klärte meine Berufung. Es ist mir ein Herzensanliegen, Menschen auf ihren Weg zu den ihnen zustehenden Lösungen zu verhelfen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding services text-center">
        <div className="container">
          <h2>Wie kann ich dir helfen?</h2>

          <div className="notice-banner">
            Hinweis: Bis auf weiteres biete ich nur noch <strong>telefonische Beratungen</strong> an.
          </div>

          <div className="services-list">
            {/* Active Service */}
            <div className="service-item active">
              <h3>Telefonische Beratung</h3>
              <span className="price">150.- CHF / Std.</span>
              <p>Ortsunabhängige spirituelle Beratung und Begleitung für deine aktuellen Lebensthemen.</p>
            </div>

            {/* Inactive Service */}
            <div className="service-item inactive">
              <h3>Behandlung in der Praxis <span className="status-badge">Pausiert</span></h3>
              <span className="price">150.- CHF / Std.</span>
              <p>Persönliche Sitzung in meinen Räumlichkeiten in Thun.</p>
            </div>

            {/* Inactive Service */}
            <div className="service-item inactive">
              <h3>Paartherapie <span className="status-badge">Pausiert</span></h3>
              <span className="price">300.- CHF / Std.</span>
              <p>Gemeinsam Lösungen finden und Beziehungen heilen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPRESSFRAGE */}
      <section id="expressfrage" className="section-padding expressfrage-section">
        <div className="container">
          <h2 className="text-center">Expressfrage</h2>

          <div className="expressfrage-info">
            <p>
              Expressfragen können Sie im untenstehenden Formular stellen.
              Je ausführlicher die Frage gestellt und die Situation beschrieben wird,
              desto klarer kann die Antwort ausgedrückt werden. Sie werden eine
              Sprachnachricht innert 2 - 3 Tagen auf Ihre E-Mail erhalten.
            </p>
            <p className="price-info">
              <strong>Kostenpunkt: 40.- CHF pro gestellte Frage.</strong>
            </p>
          </div>

          <form className="expressfrage-form" action="https://formsubmit.co/alexandrathomet@hotmail.com" method="POST">
            <input type="hidden" name="_subject" value="Neue Expressfrage" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="https://alexandrathomet.ch/#expressfrage" />

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="vorname">Vorname *</label>
                <input type="text" id="vorname" name="vorname" required />
              </div>
              <div className="form-group">
                <label htmlFor="nachname">Nachname *</label>
                <input type="text" id="nachname" name="nachname" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="telefon">Telefon-Nummer *</label>
                <input type="tel" id="telefon" name="telefon" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">E-Mail *</label>
                <input type="email" id="email" name="email" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="frage">Ihre Frage *</label>
              <textarea id="frage" name="frage" rows="6" required></textarea>
            </div>

            <p className="form-disclaimer">
              Die Expressfrage wird erst beantwortet, wenn der geschuldete Betrag beglichen ist.
              Jede Frage wird einzeln verrechnet (z.B. 3 Fragen kosten 120.- CHF).
              Besten Dank für Ihre Kenntnisnahme.
            </p>
            <p className="form-required">* Pflichtfelder</p>

            <button type="submit" className="btn">Frage absenden</button>
          </form>
        </div>
      </section>

      {/* CALENDLY EMBED */}
      <section id="calendly" className="section-padding calendly-section">
        <div className="container text-center">
          <h2 style={{ marginBottom: '40px' }}>Buche deinen Termin</h2>

          <div
            id="calendly-embed"
            style={{ minWidth: '320px', height: '700px' }}
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container text-center">
          <span className="logo-footer-text">Alexandra Thomet</span>
          <p>Oberdiessbach, Schweiz</p>
          <div className="footer-links">
            <Link to="/impressum">Impressum</Link>
            <Link to="/datenschutz">Datenschutz</Link>
          </div>
          <p style={{ fontSize: '0.8rem', marginTop: '10px' }}>&copy; 2025 Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/impressum" element={<Impressum />} />
      <Route path="/datenschutz" element={<Datenschutz />} />
    </Routes>
  )
}

export default App
