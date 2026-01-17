import { useState } from 'react'
import { 
  HiOutlineCheckCircle, 
  HiOutlineClock, 
  HiOutlineExclamationTriangle,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiDocumentArrowDown,
  HiOutlineCreditCard,
  HiOutlineBanknotes,
  HiOutlineDevicePhoneMobile
} from 'react-icons/hi2'
import { FaPaypal } from 'react-icons/fa'

const PaymentsPage = () => {
  const [step, setStep] = useState('main') // main, details, payment, confirm, success, history
  const [showDetails, setShowDetails] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState(null)
  const [showHistory, setShowHistory] = useState(false)

  // Mock data
  const currentBill = {
    amount: 245.67,
    status: 'pending', // paid, pending, overdue, partial
    dueDate: '2025-02-15',
    daysUntilDue: 12,
    period: 'Jaanuar 2025',
    accountNumber: 'LV123456789',
    address: 'E. Vilde tee 60, korter 45',
    services: [
      { id: 1, name: 'Kvartplata', amount: 85.50, tariff: '0.85 €/m²', consumption: null, recalculation: 0, discount: 0 },
      { id: 2, name: 'Küte', amount: 45.20, tariff: '0.12 €/kWh', consumption: '376.67 kWh', recalculation: -2.30, discount: 0 },
      { id: 3, name: 'Külm vesi', amount: 12.45, tariff: '1.25 €/m³', consumption: '9.96 m³', recalculation: 0, discount: 0 },
      { id: 4, name: 'Kuum vesi', amount: 28.90, tariff: '3.50 €/m³', consumption: '8.26 m³', recalculation: 0, discount: 0 },
      { id: 5, name: 'Elekter', amount: 52.30, tariff: '0.15 €/kWh', consumption: '348.67 kWh', recalculation: 0, discount: 0 },
      { id: 6, name: 'Gaas', amount: 0, tariff: '0.08 €/kWh', consumption: '0 kWh', recalculation: 0, discount: 0 },
      { id: 7, name: 'Prügi', amount: 8.50, tariff: '8.50 €', consumption: null, recalculation: 0, discount: 0 },
      { id: 8, name: 'Kapitaalremont', amount: 12.82, tariff: '0.13 €/m²', consumption: null, recalculation: 0, discount: 0 },
    ],
    total: 245.67
  }

  const paymentMethods = [
    { id: 'card', name: 'Pangakaart', icon: HiOutlineCreditCard, fee: 0 },
    { id: 'bank', name: 'Pangaviide', icon: HiOutlineBanknotes, fee: 0 },
    { id: 'paypal', name: 'PayPal', icon: FaPaypal, fee: 0.5 },
    { id: 'mobile', name: 'Mobiilimakse', icon: HiOutlineDevicePhoneMobile, fee: 0.3 }
  ]

  const getStatusInfo = () => {
    switch (currentBill.status) {
      case 'paid':
        return { text: 'Makstud', color: 'var(--success-color)', icon: HiOutlineCheckCircle }
      case 'overdue':
        return { text: 'Tähtaeg möödunud', color: 'var(--error-color)', icon: HiOutlineExclamationTriangle }
      case 'partial':
        return { text: 'Osaliselt makstud', color: 'var(--warning-color)', icon: HiOutlineClock }
      default:
        return { text: 'Ootel', color: currentBill.daysUntilDue <= 5 ? 'var(--warning-color)' : 'var(--primary-color)', icon: HiOutlineClock }
    }
  }

  const statusInfo = getStatusInfo()
  const StatusIcon = statusInfo.icon

  if (step === 'history') {
    return <PaymentHistory onBack={() => setStep('main')} />
  }

  if (step === 'success') {
    return <PaymentSuccess onBack={() => setStep('main')} amount={currentBill.amount} />
  }

  if (step === 'confirm') {
    return <PaymentConfirm 
      onBack={() => setStep('payment')} 
      onConfirm={() => setStep('success')}
      amount={currentBill.amount}
      paymentMethod={paymentMethod}
    />
  }

  if (step === 'payment') {
    return <PaymentMethod 
      onBack={() => setStep('details')} 
      onNext={(method) => {
        setPaymentMethod(method)
        setStep('confirm')
      }}
      paymentMethods={paymentMethods}
      amount={currentBill.amount}
    />
  }

  if (step === 'details') {
    return <PaymentDetails 
      onBack={() => setStep('main')} 
      onPay={() => setStep('payment')}
      bill={currentBill}
      selectedService={selectedService}
      setSelectedService={setSelectedService}
    />
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Makse</h1>
          <p>Kommunaalteenuste maksmine</p>
        </div>
      </section>

      <section className="payments-section">
        <div className="container">
          <div className="payment-main-card">
            <div className="payment-status-header">
              <div className="status-indicator" style={{ color: statusInfo.color }}>
                <StatusIcon />
                <span>{statusInfo.text}</span>
              </div>
              {currentBill.status === 'pending' && (
                <div className="due-date-info">
                  {currentBill.daysUntilDue > 0 ? (
                    <span>Tähtaeg: {currentBill.daysUntilDue} päeva</span>
                  ) : (
                    <span className="overdue">Tähtaeg möödunud</span>
                  )}
                </div>
              )}
            </div>

            <div className="payment-amount">
              <span className="amount-label">Summa maksmiseks</span>
              <div className="amount-value">{currentBill.amount.toFixed(2)} €</div>
            </div>

            <div className="payment-info-grid">
              <div className="info-item">
                <span className="info-label">Periood</span>
                <span className="info-value">{currentBill.period}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Konto number</span>
                <span className="info-value">{currentBill.accountNumber}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Aadress</span>
                <span className="info-value">{currentBill.address}</span>
              </div>
            </div>

            <div className="payment-actions">
              <button 
                className="btn btn-primary btn-large"
                onClick={() => setStep('details')}
              >
                Maksta
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => setStep('history')}
              >
                Maksete ajalugu
              </button>
            </div>

            <div className="payment-details-toggle">
              <button 
                className="toggle-details-btn"
                onClick={() => setShowDetails(!showDetails)}
              >
                {showDetails ? (
                  <>
                    <span>Peida üksikasjad</span>
                    <HiOutlineChevronUp />
                  </>
                ) : (
                  <>
                    <span>Näita üksikasju</span>
                    <HiOutlineChevronDown />
                  </>
                )}
              </button>
              
              {showDetails && (
                <div className="services-preview">
                  <h3>Teenused</h3>
                  <div className="services-list">
                    {currentBill.services.filter(s => s.amount > 0).map(service => (
                      <div key={service.id} className="service-item">
                        <span className="service-name">{service.name}</span>
                        <span className="service-amount">{service.amount.toFixed(2)} €</span>
                      </div>
                    ))}
                  </div>
                  <button 
                    className="btn btn-outline btn-sm"
                    onClick={() => setStep('details')}
                  >
                    Vaata täpset arvet
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Payment Details Component
const PaymentDetails = ({ onBack, onPay, bill, selectedService, setSelectedService }) => {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Makse üksikasjad</h1>
          <p>Arve täpne kokkuvõte</p>
        </div>
      </section>

      <section className="payments-section">
        <div className="container">
          <div className="payment-details-card">
            <div className="details-header">
              <button className="btn-back" onClick={onBack}>← Tagasi</button>
              <div className="details-summary">
                <span className="period">{bill.period}</span>
                <div className="total-amount">{bill.total.toFixed(2)} €</div>
              </div>
            </div>

            <div className="services-table">
              <div className="table-header">
                <div className="col-service">Teenus</div>
                <div className="col-tariff">Tariif</div>
                <div className="col-consumption">Kulu</div>
                <div className="col-amount">Summa</div>
              </div>
              
              {bill.services.map(service => (
                <div 
                  key={service.id} 
                  className={`service-row ${selectedService === service.id ? 'expanded' : ''}`}
                  onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                >
                  <div className="service-main">
                    <div className="col-service">
                      <span className="service-name">{service.name}</span>
                    </div>
                    <div className="col-tariff">{service.tariff}</div>
                    <div className="col-consumption">{service.consumption || '-'}</div>
                    <div className="col-amount">{service.amount.toFixed(2)} €</div>
                  </div>
                  {selectedService === service.id && (
                    <div className="service-details">
                      {service.recalculation !== 0 && (
                        <div className="detail-item">
                          <span>Ümberarvutus:</span>
                          <span>{service.recalculation > 0 ? '+' : ''}{service.recalculation.toFixed(2)} €</span>
                        </div>
                      )}
                      {service.discount > 0 && (
                        <div className="detail-item">
                          <span>Soodustus:</span>
                          <span>-{service.discount.toFixed(2)} €</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="payment-total">
              <div className="total-row">
                <span>Kokku:</span>
                <span className="total-value">{bill.total.toFixed(2)} €</span>
              </div>
            </div>

            <div className="payment-actions">
              <button className="btn btn-primary btn-large" onClick={onPay}>
                Jätka maksmisega
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Payment Method Selection Component
const PaymentMethod = ({ onBack, onNext, paymentMethods, amount }) => {
  const [selectedMethod, setSelectedMethod] = useState(null)
  const [saveCard, setSaveCard] = useState(false)
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  })

  const handleCardInput = (e) => {
    let value = e.target.value
    const name = e.target.name

    if (name === 'number') {
      value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim()
      if (value.length <= 19) {
        setCardData(prev => ({ ...prev, [name]: value }))
      }
    } else if (name === 'expiry') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2')
      if (value.length <= 5) {
        setCardData(prev => ({ ...prev, [name]: value }))
      }
    } else if (name === 'cvv') {
      value = value.replace(/\D/g, '')
      if (value.length <= 3) {
        setCardData(prev => ({ ...prev, [name]: value }))
      }
    } else {
      setCardData(prev => ({ ...prev, [name]: value }))
    }
  }

  const totalAmount = amount + (selectedMethod ? paymentMethods.find(m => m.id === selectedMethod)?.fee || 0 : 0)

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Makseviis</h1>
          <p>Valige makseviis</p>
        </div>
      </section>

      <section className="payments-section">
        <div className="container">
          <div className="payment-method-card">
            <button className="btn-back" onClick={onBack}>← Tagasi</button>

            <div className="payment-summary">
              <span className="summary-label">Maksete summa</span>
              <div className="summary-amount">{amount.toFixed(2)} €</div>
            </div>

            <div className="payment-methods-list">
              {paymentMethods.map(method => {
                const MethodIcon = method.icon
                const isSelected = selectedMethod === method.id
                return (
                  <div 
                    key={method.id}
                    className={`payment-method-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedMethod(method.id)}
                  >
                    <MethodIcon className="method-icon" />
                    <div className="method-info">
                      <span className="method-name">{method.name}</span>
                      {method.fee > 0 && (
                        <span className="method-fee">Komisjon: {method.fee.toFixed(2)} €</span>
                      )}
                    </div>
                    {isSelected && <div className="checkmark">✓</div>}
                  </div>
                )
              })}
            </div>

            {selectedMethod === 'card' && (
              <div className="card-form">
                <h3>Kaardi andmed</h3>
                <div className="form-group">
                  <label>Kaardi number</label>
                  <input
                    type="text"
                    name="number"
                    value={cardData.number}
                    onChange={handleCardInput}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Kehtiv kuni</label>
                    <input
                      type="text"
                      name="expiry"
                      value={cardData.expiry}
                      onChange={handleCardInput}
                      placeholder="MM/AA"
                      maxLength="5"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={cardData.cvv}
                      onChange={handleCardInput}
                      placeholder="123"
                      maxLength="3"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Kaardi omaniku nimi</label>
                  <input
                    type="text"
                    name="name"
                    value={cardData.name}
                    onChange={handleCardInput}
                    placeholder="JOHN DOE"
                  />
                </div>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={saveCard}
                    onChange={(e) => setSaveCard(e.target.checked)}
                  />
                  <span>Salvesta kaart tulevasteks makseteks</span>
                </label>
              </div>
            )}

            <div className="security-info">
              <div className="security-badge">
                <span>🔒</span>
                <span>Turvaline ühendus (SSL)</span>
              </div>
            </div>

            {selectedMethod && (
              <div className="payment-total-final">
                <div className="total-breakdown">
                  <div className="breakdown-item">
                    <span>Arve summa:</span>
                    <span>{amount.toFixed(2)} €</span>
                  </div>
                  {paymentMethods.find(m => m.id === selectedMethod)?.fee > 0 && (
                    <div className="breakdown-item">
                      <span>Komisjon:</span>
                      <span>+{paymentMethods.find(m => m.id === selectedMethod).fee.toFixed(2)} €</span>
                    </div>
                  )}
                  <div className="breakdown-item total">
                    <span>Kokku maksta:</span>
                    <span>{totalAmount.toFixed(2)} €</span>
                  </div>
                </div>
                <button 
                  className="btn btn-primary btn-large"
                  onClick={() => onNext(selectedMethod)}
                  disabled={selectedMethod === 'card' && (!cardData.number || !cardData.expiry || !cardData.cvv || !cardData.name)}
                >
                  Jätka
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

// Payment Confirmation Component
const PaymentConfirm = ({ onBack, onConfirm, amount, paymentMethod }) => {
  const [sendReceipt, setSendReceipt] = useState(true)

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Kinnita makse</h1>
          <p>Kontrollige makseandmeid</p>
        </div>
      </section>

      <section className="payments-section">
        <div className="container">
          <div className="payment-confirm-card">
            <button className="btn-back" onClick={onBack}>← Tagasi</button>

            <div className="confirm-summary">
              <div className="confirm-amount">{amount.toFixed(2)} €</div>
              <span className="confirm-label">Maksete summa</span>
            </div>

            <div className="confirm-details">
              <div className="detail-row">
                <span>Makseviis:</span>
                <span>{paymentMethod === 'card' ? 'Pangakaart' : paymentMethod === 'bank' ? 'Pangaviide' : paymentMethod}</span>
              </div>
              <div className="detail-row">
                <span>Makse kuupäev:</span>
                <span>{new Date().toLocaleDateString('et-EE')}</span>
              </div>
              <div className="detail-row">
                <span>Saaja:</span>
                <span>E. Vilde tee 60 korteriühistu</span>
              </div>
            </div>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={sendReceipt}
                onChange={(e) => setSendReceipt(e.target.checked)}
              />
              <span>Saada kviitung e-postile</span>
            </label>

            <div className="confirm-actions">
              <button className="btn btn-outline" onClick={onBack}>
                Tühista
              </button>
              <button className="btn btn-primary btn-large" onClick={onConfirm}>
                Kinnita makse
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Payment Success Component
const PaymentSuccess = ({ onBack, amount }) => {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Makse edukalt tehtud</h1>
        </div>
      </section>

      <section className="payments-section">
        <div className="container">
          <div className="payment-success-card">
            <div className="success-icon">
              <HiOutlineCheckCircle />
            </div>
            <h2>Makse edukalt tehtud!</h2>
            <div className="success-amount">{amount.toFixed(2)} €</div>
            <div className="success-details">
              <div className="detail-item">
                <span>Kuupäev:</span>
                <span>{new Date().toLocaleString('et-EE')}</span>
              </div>
              <div className="detail-item">
                <span>Tehingu number:</span>
                <span>TXN-{Date.now().toString().slice(-8)}</span>
              </div>
            </div>

            <div className="success-actions">
              <button className="btn btn-outline">
                <HiDocumentArrowDown />
                Laadi kviitung alla
              </button>
              <button className="btn btn-outline">
                Saada e-postile
              </button>
              <button className="btn btn-primary" onClick={onBack}>
                Tagasi pealehele
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Payment History Component
const PaymentHistory = ({ onBack }) => {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const payments = [
    { id: 1, date: '2025-01-15', amount: 245.67, status: 'success', method: 'card', period: 'Detsember 2024', transactionId: 'TXN-12345678' },
    { id: 2, date: '2024-12-10', amount: 238.45, status: 'success', method: 'bank', period: 'November 2024', transactionId: 'TXN-12345677' },
    { id: 3, date: '2024-11-08', amount: 252.30, status: 'success', method: 'card', period: 'Oktoober 2024', transactionId: 'TXN-12345676' },
  ]

  const filteredPayments = payments.filter(payment => {
    if (filter !== 'all' && payment.status !== filter) return false
    if (searchTerm && !payment.transactionId.includes(searchTerm)) return false
    return true
  })

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Maksete ajalugu</h1>
          <p>Kõik teie tehtud maksed</p>
        </div>
      </section>

      <section className="payments-section">
        <div className="container">
          <div className="payment-history-card">
            <button className="btn-back" onClick={onBack}>← Tagasi</button>

            <div className="history-filters">
              <input
                type="text"
                placeholder="Otsi tehingu numbri järgi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="all">Kõik staatused</option>
                <option value="success">Õnnestunud</option>
                <option value="pending">Ootel</option>
                <option value="failed">Ebaõnnestunud</option>
              </select>
            </div>

            <div className="payments-list">
              {filteredPayments.map(payment => (
                <div key={payment.id} className="payment-history-item">
                  <div className="payment-info">
                    <div className="payment-date">{new Date(payment.date).toLocaleDateString('et-EE')}</div>
                    <div className="payment-period">{payment.period}</div>
                    <div className="payment-transaction">Tehing: {payment.transactionId}</div>
                  </div>
                  <div className="payment-amount-history">{payment.amount.toFixed(2)} €</div>
                  <div className="payment-status-badge success">Õnnestunud</div>
                  <button className="btn-icon">
                    <HiDocumentArrowDown />
                  </button>
                </div>
              ))}
            </div>

            {filteredPayments.length === 0 && (
              <div className="empty-state">
                <p>Maksed ei leitud</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default PaymentsPage
