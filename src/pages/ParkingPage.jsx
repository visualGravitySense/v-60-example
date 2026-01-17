import { useState } from 'react'

const ParkingPage = () => {
  const [formData, setFormData] = useState({
    apartment: '',
    email: '',
    phone: '',
    car: '',
    registration: '',
    type: '',
    notes: ''
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}
    
    Object.keys(formData).forEach(key => {
      if (key !== 'notes' && !formData[key]) {
        newErrors[key] = 'See väli on kohustuslik'
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    await new Promise(resolve => setTimeout(resolve, 1500))
    setSuccess(true)
  }

  if (success) {
    return (
      <>
        <section className="page-header">
          <div className="container">
            <h1>Parkimine</h1>
            <p>Parkimisluba ja parkimisreeglid</p>
          </div>
        </section>
        <section className="content-section">
          <div className="container">
            <div className="form-wrapper">
              <div className="success-message">
                <h3>✓ Taotlus edukalt esitatud!</h3>
                <p>Teie taotlus on saadetud juhatusele. Võtame Teiega ühendust lähiajal.</p>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Parkimine</h1>
          <p>Parkimisluba ja parkimisreeglid</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="info-alert">
            <h3>⚠️ Oluline teadaanne</h3>
            <p><strong>Kogu kollasega tähistatud parkimisala on jälle ühistu kasutuses ja alates 01. jaanuar 2026</strong> tohib parkida sellel alal ainult uuendatud parkimiskaartidega.</p>
            <p>Kõik ilma vastava märgiseta kaardid muutuvad sellest kuupäevast kehtetuks ja parkimiskontrolli teostaval ettevõttel on õigus nendele autodele väljastada leppetrahv.</p>
          </div>

          <div className="parking-diagram">
            <h2>Parkimisala</h2>
            <div className="diagram-container">
              <div className="parking-area">
                <div className="parking-spaces">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="parking-space"></div>
                  ))}
                </div>
                <div className="parking-label">P = 36 kohta</div>
              </div>
              <div className="no-parking-sign left">🚫</div>
              <div className="no-parking-sign right">🚫</div>
            </div>
          </div>

          <div className="parking-permit-example">
            <h2>Parkimisluba näidis</h2>
            <div className="permit-card">
              <div className="permit-header">
                <h3>Parkimisluba</h3>
                <div className="permit-number">000000000</div>
              </div>
              <div className="permit-body">
                <div className="permit-barcode">
                  <div className="barcode">|||| |||| |||| ||||</div>
                  <p className="barcode-hint">Aseta triipkood vastu auto esiklaasi!</p>
                </div>
                <div className="permit-logo">
                  <div className="parking-p">P</div>
                  <div className="parking-brand">EuroPark</div>
                </div>
              </div>
              <div className="permit-sticker">
                <div className="hologram">327312<br/>AUTHENTIC</div>
              </div>
            </div>
          </div>

          <div className="contact-box">
            <h3>Parkimiskaardi uuendamine</h3>
            <p>Kui Teie korteri parkimiskaart on veel uuendamata, siis palun võtta ühendust juhatusega:</p>
            <div className="contact-info">
              <a href="mailto:juhatus@vilde60.ee" className="contact-link">📧 juhatus@vilde60.ee</a>
              <a href="tel:53334377" className="contact-link">📞 53 334 377</a>
            </div>
          </div>

          <div className="form-wrapper" style={{ marginTop: '3rem' }}>
            <h2>Taotlus parkimislubale</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="parking-apartment">Korteri number *</label>
                <input
                  type="text"
                  id="parking-apartment"
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleChange}
                  className={errors.apartment ? 'error' : ''}
                  required
                />
                {errors.apartment && <span className="error-message">{errors.apartment}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="parking-email">E-posti aadress *</label>
                <input
                  type="email"
                  id="parking-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="parking-phone">Telefoninumber *</label>
                <input
                  type="tel"
                  id="parking-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                  required
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="parking-car">Auto mark ja mudel *</label>
                <input
                  type="text"
                  id="parking-car"
                  name="car"
                  value={formData.car}
                  onChange={handleChange}
                  className={errors.car ? 'error' : ''}
                  required
                  placeholder="Näiteks: Toyota Corolla"
                />
                {errors.car && <span className="error-message">{errors.car}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="parking-registration">Auto registreerimisnumber *</label>
                <input
                  type="text"
                  id="parking-registration"
                  name="registration"
                  value={formData.registration}
                  onChange={handleChange}
                  className={errors.registration ? 'error' : ''}
                  required
                  placeholder="Näiteks: 123ABC"
                />
                {errors.registration && <span className="error-message">{errors.registration}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="parking-type">Taotlus tüüp *</label>
                <select
                  id="parking-type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={errors.type ? 'error' : ''}
                  required
                >
                  <option value="">Valige...</option>
                  <option value="new">Uus parkimisluba</option>
                  <option value="renewal">Parkimisluba uuendamine</option>
                  <option value="replacement">Parkimisluba vahetamine</option>
                </select>
                {errors.type && <span className="error-message">{errors.type}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="parking-notes">Märkused (valikuline)</label>
                <textarea
                  id="parking-notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block">Esita taotlus</button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .info-alert {
          background: #fff3cd;
          border: 2px solid #ffc107;
          border-radius: 12px;
          padding: 2rem;
          margin-bottom: 3rem;
        }
        
        .info-alert h3 {
          color: #856404;
          margin-bottom: 1rem;
        }
        
        .info-alert p {
          color: #856404;
          margin-bottom: 0.5rem;
        }
        
        .parking-diagram {
          margin: 3rem 0;
          text-align: center;
        }
        
        .diagram-container {
          position: relative;
          margin: 2rem 0;
          padding: 2rem;
        }
        
        .parking-area {
          background: #ffeb3b;
          padding: 2rem;
          border-radius: 12px;
          position: relative;
          margin: 0 60px;
        }
        
        .parking-spaces {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 1rem;
          margin-bottom: 1rem;
        }
        
        .parking-space {
          height: 60px;
          background: #fff;
          border: 2px dashed #ccc;
          border-radius: 4px;
        }
        
        .parking-label {
          font-weight: 600;
          color: var(--text-dark);
        }
        
        .no-parking-sign {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          font-size: 3rem;
        }
        
        .no-parking-sign.left {
          left: 0;
        }
        
        .no-parking-sign.right {
          right: 0;
        }
        
        .parking-permit-example {
          margin: 3rem 0;
        }
        
        .permit-card {
          background: white;
          border: 2px solid var(--border-color);
          border-radius: 12px;
          padding: 2rem;
          max-width: 500px;
          margin: 0 auto;
          position: relative;
        }
        
        .permit-header {
          text-align: center;
          margin-bottom: 1.5rem;
        }
        
        .permit-header h3 {
          color: #ff9800;
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }
        
        .permit-number {
          font-size: 1.25rem;
          font-weight: 600;
          letter-spacing: 2px;
        }
        
        .permit-body {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        
        .permit-barcode {
          flex: 1;
        }
        
        .barcode {
          font-family: monospace;
          font-size: 1.5rem;
          letter-spacing: 4px;
          margin-bottom: 0.5rem;
        }
        
        .barcode-hint {
          font-size: 0.875rem;
          color: var(--text-light);
        }
        
        .permit-logo {
          text-align: center;
        }
        
        .parking-p {
          font-size: 4rem;
          font-weight: 700;
          color: #2196f3;
          line-height: 1;
        }
        
        .parking-brand {
          font-size: 0.875rem;
          color: var(--text-dark);
          font-weight: 600;
        }
        
        .permit-sticker {
          text-align: center;
        }
        
        .hologram {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.875rem;
          line-height: 1.4;
        }
        
        .contact-box {
          background: var(--bg-light);
          border-radius: 12px;
          padding: 2rem;
          margin: 3rem 0;
          text-align: center;
        }
        
        .contact-box h3 {
          margin-bottom: 1rem;
          color: var(--text-dark);
        }
        
        .contact-info {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 1rem;
        }
        
        .contact-link {
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          transition: var(--transition);
        }
        
        .contact-link:hover {
          color: var(--primary-dark);
        }
        
        @media (max-width: 768px) {
          .parking-area {
            margin: 0 40px;
          }
          
          .parking-spaces {
            grid-template-columns: repeat(3, 1fr);
          }
          
          .no-parking-sign {
            font-size: 2rem;
          }
        }
      `}</style>
    </>
  )
}

export default ParkingPage
