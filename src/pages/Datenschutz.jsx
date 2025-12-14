import { Link } from 'react-router-dom'
import '../App.css'

function Datenschutz() {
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
          <h1>Datenschutzerklärung</h1>

          <h2>1. Verantwortliche Stelle</h2>
          <p>
            Alexandra Thomet<br />
            Oberdorfweg 3<br />
            3672 Oberdiessbach<br />
            Schweiz
          </p>

          <h2>2. Erhebung und Verwendung von Daten</h2>
          <p>
            Der Schutz Ihrer Privatsphäre ist uns ein wichtiges Anliegen. Diese
            Datenschutzerklärung informiert Sie darüber, welche personenbezogenen
            Daten wir erheben und wie wir diese verwenden.
          </p>

          <h2>3. Server-Logfiles</h2>
          <p>
            Bei jedem Zugriff auf diese Website werden automatisch Informationen
            erfasst, die Ihr Browser übermittelt. Diese Daten sind nicht bestimmten
            Personen zuordenbar und werden nicht mit anderen Datenquellen zusammengeführt.
          </p>

          <h2>4. Cookies</h2>
          <p>
            Diese Website kann Cookies verwenden, um die Benutzerfreundlichkeit zu
            verbessern. Cookies sind kleine Textdateien, die auf Ihrem Gerät gespeichert
            werden. Sie können Ihren Browser so einstellen, dass Sie über das Setzen von
            Cookies informiert werden.
          </p>

          <h2>5. Calendly</h2>
          <p>
            Für die Terminbuchung verwenden wir den Dienst Calendly. Wenn Sie einen
            Termin buchen, werden Ihre eingegebenen Daten von Calendly verarbeitet.
            Weitere Informationen finden Sie in der Datenschutzerklärung von Calendly.
          </p>

          <h2>6. Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft über die Sie betreffenden personenbezogenen
            Daten. Sie können jederzeit die Berichtigung, Löschung oder Einschränkung
            der Verarbeitung Ihrer Daten verlangen.
          </p>

          <h2>7. Änderungen</h2>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung jederzeit anzupassen,
            damit sie stets den aktuellen rechtlichen Anforderungen entspricht.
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

export default Datenschutz
