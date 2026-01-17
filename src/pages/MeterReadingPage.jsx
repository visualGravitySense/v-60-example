import { useState } from 'react'
import MultiStepForm from '../components/MultiStepForm'

const MeterReadingPage = () => {
  const [submitted, setSubmitted] = useState(false)

  const steps = [
    {
      label: 'Kontaktandmed',
      title: 'Kontaktandmed',
      description: 'Palun sisestage oma kontaktandmed',
      fields: [
        {
          name: 'apartmentNumber',
          label: 'Korteri number',
          type: 'text',
          required: true,
          placeholder: 'Näiteks: 12',
          pattern: '[0-9]+'
        },
        {
          name: 'email',
          label: 'E-posti aadress',
          type: 'email',
          required: true,
          placeholder: 'nimi@example.com'
        },
        {
          name: 'phone',
          label: 'Telefoninumber',
          type: 'tel',
          required: false,
          placeholder: 'Näiteks: 53 334 377',
          pattern: '[0-9\\s\\-\\+]+'
        }
      ]
    },
    {
      label: 'Veenäidud',
      title: 'Veenäidud',
      description: 'Sisestage oma veenäidud kuupäevaga',
      fields: [
        {
          name: 'readingDate',
          label: 'Näidud kuupäev',
          type: 'date',
          required: true
        },
        {
          name: 'coldWater',
          label: 'Külm vesi (m³)',
          type: 'number',
          required: true,
          placeholder: 'Näiteks: 123.456',
          min: 0,
          step: 0.001
        },
        {
          name: 'hotWater',
          label: 'Soe vesi (m³)',
          type: 'number',
          required: true,
          placeholder: 'Näiteks: 98.765',
          min: 0,
          step: 0.001
        },
        {
          name: 'notes',
          label: 'Märkused (valikuline)',
          type: 'textarea',
          required: false,
          placeholder: 'Lisage vajadusel täiendavat infot...',
          rows: 4
        }
      ]
    },
    {
      label: 'Kinnitamine',
      title: 'Kinnitamine',
      description: 'Palun kontrollige oma andmed ja kinnitage saatmine',
      fields: [
        {
          name: 'confirm',
          label: 'Kinnitan, et andmed on õiged ja täielikud',
          type: 'checkbox',
          required: true
        }
      ],
      summary: [
        { label: 'Korteri number', field: 'apartmentNumber' },
        { label: 'E-posti aadress', field: 'email' },
        { label: 'Telefoninumber', field: 'phone' },
        { label: 'Näidud kuupäev', field: 'readingDate' },
        { label: 'Külm vesi', field: 'coldWater' },
        { label: 'Soe vesi', field: 'hotWater' }
      ]
    }
  ]

  const handleSubmit = async (formData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Meter reading submitted:', formData)
    setSubmitted(true)
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Veenäitude teatamine</h1>
          <p>Palun edastage oma veenäidud, et tagada täpne arvestus</p>
        </div>
      </section>

      <section className="form-section">
        <div className="container">
          <MultiStepForm steps={steps} onSubmit={handleSubmit} />
        </div>
      </section>
    </>
  )
}

export default MeterReadingPage
