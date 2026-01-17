const EmergencyBanner = () => {
  return (
    <section className="emergency-banner">
      <div className="container">
        <div className="emergency-content">
          <div className="emergency-icon">🚨</div>
          <div className="emergency-info">
            <h3>Hädaabi kontaktid</h3>
            <p>Kui teil on hädaolukord, võtke kohe ühendust:</p>
            <div className="emergency-contacts">
              <a href="tel:112" className="emergency-link">Häirekeskus: 112</a>
              <a href="tel:53334377" className="emergency-link">Juhatus: 53 334 377</a>
              <a href="mailto:juhatus@vilde60.ee" className="emergency-link">juhatus@vilde60.ee</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EmergencyBanner
