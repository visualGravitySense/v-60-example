const ProtocolsPage = () => {
  const protocols = [
    {
      icon: '📋',
      title: 'Üldkoosoleku protokoll',
      description: 'Viimane üldkoosoleku protokoll',
      date: 'Detsember 2025'
    }
  ]

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Protokollid</h1>
          <p>Koosolekute protokollid</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="documents-list">
            {protocols.map((protocol, index) => (
              <div key={index} className="document-item">
                <div className="document-icon">{protocol.icon}</div>
                <div className="document-info">
                  <h3>{protocol.title}</h3>
                  <p>{protocol.description}</p>
                  <span className="document-date">{protocol.date}</span>
                </div>
                <a href="#" className="btn btn-outline">Vaata</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .documents-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .document-item {
          background: var(--bg-white);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 2rem;
          display: flex;
          align-items: center;
          gap: 2rem;
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
        }
        
        .document-item:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--primary-color);
        }
        
        .document-icon {
          font-size: 3rem;
        }
        
        .document-info {
          flex: 1;
        }
        
        .document-info h3 {
          margin-bottom: 0.5rem;
          color: var(--text-dark);
        }
        
        .document-info p {
          color: var(--text-light);
          margin-bottom: 0.5rem;
        }
        
        .document-date {
          font-size: 0.875rem;
          color: var(--text-light);
        }
        
        @media (max-width: 768px) {
          .document-item {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </>
  )
}

export default ProtocolsPage
