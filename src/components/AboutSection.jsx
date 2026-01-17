import { Link } from 'react-router-dom'

const AboutSection = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Meie kogukond</h2>
            <p>E. Vilde tee 60 korteriühistu on aktiivne kogukond, mis püüab luua mugavat ja turvalist elukeskkonda kõigile elanikele. Meie veebileht on loodud selleks, et hõlbustada suhtlust ja teenuste kasutamist.</p>
            <p>Siin leiate:</p>
            <ul className="about-list">
              <li>✓ Kiire juurdepääs kõigile olulistele teenustele</li>
              <li>✓ Võimaluse uuendada kontaktandmeid ja edastada veenäiteid</li>
              <li>✓ Juurdepääsu kõigile dokumentidele ja protokollidele</li>
              <li>✓ Info parkimiskohtade ja muude teenuste kohta</li>
            </ul>
            <Link to="/juhatus" className="btn btn-outline">Võta ühendust juhatusega</Link>
          </div>
          <div className="about-image">
            <div className="placeholder-image">
              <span>🏢</span>
              <p>Hoone foto</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
