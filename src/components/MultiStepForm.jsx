import { useState } from 'react'

const MultiStepForm = ({ steps, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const validateStep = (stepNumber) => {
    const step = steps[stepNumber - 1]
    const newErrors = {}

    step.fields.forEach(field => {
      if (field.type === 'checkbox') {
        if (field.required && !formData[field.name]) {
          newErrors[field.name] = 'Palun kinnitage'
        }
      } else if (field.required && !formData[field.name]) {
        newErrors[field.name] = 'See väli on kohustuslik'
      } else if (field.type === 'email' && formData[field.name]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(formData[field.name])) {
          newErrors[field.name] = 'Palun sisestage kehtiv e-posti aadress'
        }
      } else if (field.type === 'number' && formData[field.name]) {
        const numValue = parseFloat(formData[field.name])
        if (isNaN(numValue) || numValue < 0) {
          newErrors[field.name] = 'Palun sisestage kehtiv positiivne number'
        }
      } else if (field.type === 'date' && formData[field.name]) {
        const date = new Date(formData[field.name])
        const today = new Date()
        if (date > today) {
          newErrors[field.name] = 'Kuupäev ei saa olla tulevikus'
        }
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (validateStep(currentStep)) {
      setSuccess(true)
      if (onSubmit) {
        await onSubmit(formData)
      }
    }
  }

  if (success) {
    return (
      <div className="success-message">
        <h3>✓ Andmed edukalt edastatud!</h3>
        <p>Teie andmed on kinnitatud ja saadetud. Kinnituse e-kiri saadetakse Teile mõne minuti jooksul.</p>
      </div>
    )
  }

  return (
    <div className="form-wrapper">
      <div className="form-steps">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`step ${currentStep === index + 1 ? 'active' : ''} ${currentStep > index + 1 ? 'completed' : ''}`}
            data-step={index + 1}
          >
            <div className="step-circle">{index + 1}</div>
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="multi-step-form">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`form-step ${currentStep === index + 1 ? 'active' : ''}`}
            data-step={index + 1}
          >
            <h2>{step.title}</h2>
            {step.description && <p className="form-description">{step.description}</p>}

            {step.fields.map((field) => (
              <div key={field.name} className="form-group">
                {field.type === 'checkbox' ? (
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      id={field.name}
                      name={field.name}
                      checked={formData[field.name] || false}
                      onChange={(e) => {
                        setFormData(prev => ({ ...prev, [field.name]: e.target.checked }))
                        if (errors[field.name]) {
                          setErrors(prev => ({ ...prev, [field.name]: '' }))
                        }
                      }}
                      className={errors[field.name] ? 'error' : ''}
                      required={field.required}
                    />
                    <span>{field.label} {field.required && '*'}</span>
                  </label>
                ) : (
                  <>
                    <label htmlFor={field.name}>
                      {field.label} {field.required && '*'}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        id={field.name}
                        name={field.name}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                        className={errors[field.name] ? 'error' : ''}
                        required={field.required}
                        placeholder={field.placeholder}
                        rows={field.rows || 4}
                      />
                    ) : field.type === 'select' ? (
                      <select
                        id={field.name}
                        name={field.name}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                        className={errors[field.name] ? 'error' : ''}
                        required={field.required}
                      >
                        <option value="">Valige...</option>
                        {field.options?.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        id={field.name}
                        name={field.name}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                        className={errors[field.name] ? 'error' : ''}
                        required={field.required}
                        placeholder={field.placeholder}
                        min={field.min}
                        step={field.step}
                        pattern={field.pattern}
                      />
                    )}
                  </>
                )}
                {errors[field.name] && (
                  <span className="error-message">{errors[field.name]}</span>
                )}
                {field.hint && <small className="form-hint">{field.hint}</small>}
              </div>
            ))}

            {step.summary && currentStep === steps.length && (
              <div className="confirmation-summary">
                {step.summary.map((item, idx) => {
                  let value = formData[item.field] || '-'
                  if (item.field === 'readingDate' && value !== '-') {
                    const date = new Date(value)
                    value = date.toLocaleDateString('et-EE', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })
                  }
                  return (
                    <div key={idx} className="summary-item">
                      <strong>{item.label}:</strong>
                      <span>{value}</span>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="form-navigation">
              {currentStep > 1 ? (
                <button type="button" className="btn btn-outline" onClick={prevStep}>
                  Tagasi
                </button>
              ) : (
                <div></div>
              )}
              {currentStep < steps.length ? (
                <button type="button" className="btn btn-primary" onClick={nextStep}>
                  Järgmine
                </button>
              ) : (
                <button type="submit" className="btn btn-primary">
                  Saada
                </button>
              )}
            </div>
          </div>
        ))}
      </form>
    </div>
  )
}

export default MultiStepForm
