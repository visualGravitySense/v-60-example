import { useState } from 'react'

const InvoicePage = () => {
  const [formData, setFormData] = useState({
    apartment: '',
    email: '',
    name: '',
    confirm: false
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!formData.apartment) newErrors.apartment = 'See väli on kohustuslik'
    if (!formData.email) {
      newErrors.email = 'See väli on kohustuslik'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Palun sisestage kehtiv e-posti aadress'
    }
    if (!formData.name) newErrors.name = 'See väli on kohustuslik'
    if (!formData.confirm) newErrors.confirm = 'Palun kinnitage taotlus'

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
            <h1>Arve e-postile</h1>
            <p>Taotlege arvete saamist e-postile</p>
          </div>
        </section>
        <section className="form-section">
          <div className="container">
            <div className="form-wrapper">
              <div className="success-message">
                <h3>✓ Taotlus edukalt esitatud!</h3>
                <p>Teie taotlus on kinnitatud. Järgmised arved saadetakse Teile e-postile.</p>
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
          <h1>Arve e-postile</h1>
          <p>Taotlege arvete saamist e-postile</p>
        </div>
      </section>

      <section className="form-section">
        <div className="container">
          <div className="form-wrapper">
            <form onSubmit={handleSubmit}>
              <h2>Arve e-postile taotlus</h2>
              <p className="form-description">Palun täitke väljad, et saada arveid e-postile</p>

              <div className="form-group">
                <label htmlFor="invoice-apartment">Korteri number *</label>
                <input
                  type="text"
                  id="invoice-apartment"
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleChange}
                  className={errors.apartment ? 'error' : ''}
                  required
                />
                {errors.apartment && <span className="error-message">{errors.apartment}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="invoice-email">E-posti aadress *</label>
                <input
                  type="email"
                  id="invoice-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
                <small className="form-hint">Arved saadetakse sellele aadressile</small>
              </div>

              <div className="form-group">
                <label htmlFor="invoice-name">Nimi *</label>
                <input
                  type="text"
                  id="invoice-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                  required
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="confirm"
                    checked={formData.confirm}
                    onChange={handleChange}
                    className={errors.confirm ? 'error' : ''}
                    required
                  />
                  <span>Kinnitan, et soovin saada arveid e-postile *</span>
                </label>
                {errors.confirm && <span className="error-message">{errors.confirm}</span>}
              </div>

              <button type="submit" className="btn btn-primary btn-block">Esita taotlus</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default InvoicePage
