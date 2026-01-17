const DocumentsPage = () => {
  const categories = [
    {
      title: 'Põhidokumendid',
      documents: [
        {
          icon: '📄',
          title: 'Põhikiri',
          date: 'Viimati uuendatud: 2024'
        }
      ]
    },
    {
      title: 'Reeglid ja juhendid',
      documents: [
        {
          icon: '📋',
          title: 'Korteriühistu reeglid',
          date: 'Viimati uuendatud: 2025'
        }
      ]
    }
  ]

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Dokumendid</h1>
          <p>Kõik ühistu dokumendid ühes kohas</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="documents-grid">
            {categories.map((category, catIndex) => (
              <div key={catIndex} className="document-category">
                <h2>{category.title}</h2>
                <div className="documents-list">
                  {category.documents.map((doc, docIndex) => (
                    <div key={docIndex} className="document-item">
                      <div className="document-icon">{doc.icon}</div>
                      <div className="document-info">
                        <h3>{doc.title}</h3>
                        <span className="document-date">{doc.date}</span>
                      </div>
                      <a href="#" className="btn btn-outline">Laadi alla</a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .documents-grid {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        
        .document-category h2 {
          margin-bottom: 1.5rem;
          color: var(--text-dark);
          font-size: 1.5rem;
        }
        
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

export default DocumentsPage
