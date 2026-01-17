import { useState } from 'react'

const ContactUpdatePage = () => {
  const [formData, setFormData] = useState({
    apartment: '',
    email: '',
    phone: '',
    firstname: '',
    lastname: '',
    preferences: {
      newsletter: true,
      notifications: true,
      invoices: false
    },
    notes: ''
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [name]: checked
        }
      }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    const newErrors = {}
    if (!formData.apartment) newErrors.apartment = 'See väli on kohustuslik'
    if (!formData.email) {
      newErrors.email = 'See väli on kohustuslik'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Palun sisestage kehtiv e-posti aadress'
    }
    if (!formData.phone) newErrors.phone = 'See väli on kohustuslik'
    if (!formData.firstname) newErrors.firstname = 'See väli on kohustuslik'
    if (!formData.lastname) newErrors.lastname = 'See väli on kohustuslik'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setLoading(false)
      return
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess(true)
    } catch (error) {
      setErrors({ submit: 'Viga andmete uuendamisel. Palun proovige uuesti.' })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <>
        <section className="page-header">
          <div className="container">
            <h1>Kontaktandmete värskendamine</h1>
            <p>Uuendage oma kontaktandmeid, et saada tähtsaid teadaandeid</p>
          </div>
        </section>
        <section className="form-section">
          <div className="container">
            <div className="form-wrapper">
              <div className="success-message">
                <h3>✓ Kontaktandmed edukalt uuendatud!</h3>
                <p>Teie kontaktandmed on salvestatud. Kinnituse e-kiri saadetakse Teile mõne minuti jooksul.</p>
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
          <h1>Kontaktandmete värskendamine</h1>
          <p>Uuendage oma kontaktandmeid, et saada tähtsaid teadaandeid</p>
        </div>
      </section>

      <section className="form-section">
        <div className="container">
          <div className="form-wrapper">
            <form onSubmit={handleSubmit}>
              <h2>Kontaktandmed</h2>
              <p className="form-description">Palun täitke kõik väljad, mida soovite uuendada</p>

              {errors.submit && <div className="error-message">{errors.submit}</div>}

              <div className="form-group">
                <label htmlFor="contact-apartment">Korteri number *</label>
                <input
                  type="text"
                  id="contact-apartment"
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleChange}
                  className={errors.apartment ? 'error' : ''}
                  required
                  pattern="[0-9]+"
                  placeholder="Näiteks: 12"
                />
                {errors.apartment && <span className="error-message">{errors.apartment}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">E-posti aadress *</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  required
                  placeholder="nimi@example.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
                <small className="form-hint">Arved saadetakse sellele aadressile</small>
              </div>

              <div className="form-group">
                <label htmlFor="contact-phone">Telefoninumber *</label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                  required
                  pattern="[0-9\s\-\+]+"
                  placeholder="Näiteks: 53 334 377"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-firstname">Eesnimi *</label>
                  <input
                    type="text"
                    id="contact-firstname"
                    name="firstname"
                    value={formData.firstname}
                    onChange={handleChange}
                    className={errors.firstname ? 'error' : ''}
                    required
                  />
                  {errors.firstname && <span className="error-message">{errors.firstname}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="contact-lastname">Perekonnanimi *</label>
                  <input
                    type="text"
                    id="contact-lastname"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleChange}
                    className={errors.lastname ? 'error' : ''}
                    required
                  />
                  {errors.lastname && <span className="error-message">{errors.lastname}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>Eelistused</label>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="newsletter"
                      checked={formData.preferences.newsletter}
                      onChange={handleChange}
                    />
                    <span>Soovin saada uudiskirju</span>
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="notifications"
                      checked={formData.preferences.notifications}
                      onChange={handleChange}
                    />
                    <span>Soovin saada SMS-teavitusi</span>
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="invoices"
                      checked={formData.preferences.invoices}
                      onChange={handleChange}
                    />
                    <span>Soovin saada arveid e-postile</span>
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-notes">Märkused (valikuline)</label>
                <textarea
                  id="contact-notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Lisage vajadusel täiendavat infot..."
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'Uuendatakse...' : 'Uuenda kontaktandmeid'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactUpdatePage
