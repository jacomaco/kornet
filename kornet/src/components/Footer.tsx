import './styles/Footer.css'

const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=Fatbursgatan+18A%2C+118+54+Stockholm'

function Footer() {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer-main">
        <div className="footer-info">
          <h2 className="section-heading footer-title">Kontakt</h2>

          <div className="footer-details">
            <div>
              <h3 className="footer-label">Adress</h3>
              <address className="footer-value">
                Fatbursgatan 18A<br />
                118 54 Stockholm
              </address>
              <a className="footer-link" href={directionsUrl} target="_blank" rel="noopener noreferrer">Vägbeskrivning</a>
            </div>

            <div>
              <h3 className="footer-label">Öppettider</h3>
              <dl className="footer-hours footer-value">
                <div>
                  <dt>Ons–tor</dt>
                  <dd>10–18</dd>
                </div>
                <div>
                  <dt>Fre–tis</dt>
                  <dd>Stängt</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="footer-label">Länkar</h3>
              <ul className="footer-links" role="list">
                <li><a className="footer-link" href="https://www.bokadirekt.se/places/kornets-halso-spa-5162" target="_blank" rel="noopener noreferrer">Boka tid på Bokadirekt</a></li>
                <li><a className="footer-link" href="https://www.aseaglobal.com/sv-SE?webSiteName=sofiaknutsjohansson" target="_blank" rel="noopener noreferrer">Online shop</a></li>
              </ul>
            </div>

            <div className="footer-phone">
              <h3 className="footer-label">Ring eller sms:a</h3>
              <a href="tel:+46708912510">070-891 25 10</a>
            </div>
          </div>
        </div>

        <div className="footer-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2035.7877237375267!2d18.066495216071727!3d59.31343798165389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f77fa09d05a9d%3A0x673010b9914df1be!2sFatbursgatan%2018A%2C%20118%2054%20Stockholm!5e0!3m2!1ssv!2sse!4v1715424021234!5m2!1ssv!2sse"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Karta till Kornets Hälso Spa"
          ></iframe>
        </div>

        <div className="footer-brand">
          <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 22 16 8" />
                <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
                <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
                <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" />
                <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z" />
                <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" />
                <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" />
                <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" />
          </svg>
          <div>
            <p className="footer-name">Kornets Hälso Spa</p>
            <p>Hälsosam ansikts- och kroppsvård för alla, utan tveksamma kemikalier.</p>
          </div>
        </div>

        <p className="footer-legal">
          &copy; {new Date().getFullYear()} Kornets Hälso Spa, Sofia Knuts Johansson. Alla rättigheter förbehållna. Godkänd för F-skatt.
        </p>
      </div>
    </footer>
  )
}

export default Footer
