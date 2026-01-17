const BoardPage = () => {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Juhatus</h1>
          <p>Võtke ühendust meie juhatusega</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="contact-cards">
            <div className="contact-card">
              <h3>Kontakt</h3>
              <p><strong>E-post:</strong><br />
              <a href="mailto:juhatus@vilde60.ee">juhatus@vilde60.ee</a></p>
              <p><strong>Telefon:</strong><br />
              <a href="tel:53334377">53 334 377</a></p>
            </div>
          </div>

          <div className="info-section">
            <h2>Juhatuse ülesanded</h2>
            <ul className="info-list">
              <li>Korteriühistu igapäevase tegevuse juhtimine</li>
              <li>Majandustegevuse korraldamine</li>
              <li>Hooldustööde planeerimine ja korraldamine</li>
              <li>Suhtlus elanikega</li>
              <li>Dokumentide haldamine</li>
            </ul>
          </div>
        </div>
      </section>

      <style>{`
        .contact-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        .contact-card {
          background: var(--bg-white);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 2rem;
          box-shadow: var(--shadow-sm);
        }
        
        .contact-card h3 {
          margin-bottom: 1.5rem;
          color: var(--primary-color);
        }
        
        .contact-card p {
          margin-bottom: 1rem;
          line-height: 1.8;
        }
        
        .contact-card a {
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 600;
        }
        
        .contact-card a:hover {
          text-decoration: underline;
        }
        
        .info-section {
          background: var(--bg-light);
          padding: 2rem;
          border-radius: 12px;
        }
        
        .info-section h2 {
          margin-bottom: 1.5rem;
          color: var(--text-dark);
        }
        
        .info-list {
          list-style: none;
          padding: 0;
        }
        
        .info-list li {
          padding: 0.75rem 0;
          padding-left: 1.5rem;
          position: relative;
        }
        
        .info-list li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--primary-color);
          font-weight: 600;
        }
      `}</style>
    </>
  )
}

export default BoardPage
