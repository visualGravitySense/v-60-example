import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h2 className="hero-title">Tere tulemast E. Vilde tee 60 korteriühistu veebilehele</h2>
          <p className="hero-subtitle">Meie kogukonna veebiportaal, kus leiate kõik vajaliku info ja teenused</p>
          <div className="hero-cta">
            <a href="#quick-actions" className="btn btn-primary">Alusta siit</a>
            <a href="#about" className="btn btn-secondary">Loe lähemalt</a>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span></span>
      </div>
    </section>
  )
}

export default Hero
