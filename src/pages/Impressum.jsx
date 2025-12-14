import { Link } from 'react-router-dom'
import '../App.css'

function Impressum() {
  return (
    <>
      <header>
        <div className="container">
          <nav>
            <Link to="/" className="logo">
              <span className="logo-text">Alexandra Thomet</span>
            </Link>
          </nav>
        </div>
      </header>

      <section className="legal-page">
        <div className="container">
          <h1>Impressum</h1>

          <h2>Angaben gemäss Schweizer Recht</h2>

          <h3>Verantwortlich für den Inhalt</h3>
          <p>
            Alexandra Thomet<br />
            Oberdorfweg 3<br />
            3672 Oberdiessbach<br />
            Schweiz
          </p>

          <h3>Kontakt</h3>
          <p>
            E-Mail: <a href="mailto:alexandrathomet@hotmail.com">alexandrathomet@hotmail.com</a><br />
            Website: alexandrathomet.ch
          </p>

          <h3>Haftungsausschluss</h3>
          <p>
            Die Autorin übernimmt keine Gewähr für die Richtigkeit, Genauigkeit,
            Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen.
          </p>
          <p>
            Haftungsansprüche gegen die Autorin wegen Schäden materieller oder
            immaterieller Art, die aus dem Zugriff oder der Nutzung bzw. Nichtnutzung
            der veröffentlichten Informationen, durch Missbrauch der Verbindung oder
            durch technische Störungen entstanden sind, werden ausgeschlossen.
          </p>

          <h3>Urheberrechte</h3>
          <p>
            Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder
            anderen Dateien auf dieser Website gehören ausschliesslich Alexandra Thomet
            oder den speziell genannten Rechteinhabern. Für die Reproduktion jeglicher
            Elemente ist die schriftliche Zustimmung des Urheberrechtsträgers im Voraus
            einzuholen.
          </p>

          <Link to="/" className="btn back-btn">Zurück zur Startseite</Link>
        </div>
      </section>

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

export default Impressum
