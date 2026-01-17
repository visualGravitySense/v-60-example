import { useState } from 'react'

const NewsletterSection = () => {
  const [formData, setFormData] = useState({
    email: '',
    apartment: '',
    firstname: '',
    lastname: ''
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    // Validation
    const newErrors = {}
    if (!formData.email) {
      newErrors.email = 'See väli on kohustuslik'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Palun sisestage kehtiv e-posti aadress'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setLoading(false)
      return
    }

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess(true)
      setFormData({ email: '', apartment: '', firstname: '', lastname: '' })
    } catch (error) {
      setErrors({ submit: 'Viga! Palun proovige uuesti.' })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-card">
            <div className="success-message">
              <h3>✓ Olete edukalt liitunud uudiskirjaga!</h3>
              <p>Kinnituse e-kiri saadetakse Teile mõne minuti jooksul.</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-card">
          <div className="newsletter-content">
            <h2>Liitu uudiskirjaga</h2>
            <p>Saada meiliga värsked uudised ja teadaanded</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            {errors.submit && <div className="error-message">{errors.submit}</div>}
            <div className="form-group">
              <label htmlFor="newsletter-email">E-posti aadress *</label>
              <input
                type="email"
                id="newsletter-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                required
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="newsletter-apartment">Korteri number</label>
              <input
                type="text"
                id="newsletter-apartment"
                name="apartment"
                value={formData.apartment}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="newsletter-firstname">Eesnimi</label>
                <input
                  type="text"
                  id="newsletter-firstname"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="newsletter-lastname">Perekonnanimi</label>
                <input
                  type="text"
                  id="newsletter-lastname"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Saadetakse...' : 'Liitu uudiskirjaga'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSection
