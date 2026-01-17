import { Link } from 'react-router-dom'

const QuickActions = () => {
  const actions = [
    { icon: '📊', title: 'Veenäitude teatamine', description: 'Edasta oma veenäidud', path: '/naidud' },
    { icon: '✏️', title: 'Kontaktandmete värskendamine', description: 'Uuenda oma kontaktandmeid', path: '/kontaktandmed' },
    { icon: '🚗', title: 'Parkimisluba', description: 'Uuenda parkimiskaarti', path: '/autod' },
    { icon: '📧', title: 'Arve e-postile', description: 'Saada arve e-postile', path: '/arve' },
    { icon: '👥', title: 'Juhatus', description: 'Võta ühendust juhatusega', path: '/juhatus' },
    { icon: '📄', title: 'Dokumendid', description: 'Vaata kõiki dokumente', path: '/dokumendid' },
  ]

  return (
    <section className="quick-actions" id="quick-actions">
      <div className="container">
        <h2 className="section-title">Kiired toimingud</h2>
        <p className="section-subtitle">Kõige sagedamini kasutatud teenused</p>
        <div className="actions-grid">
          {actions.map((action, index) => (
            <Link key={index} to={action.path} className="action-card">
              <div className="action-icon">{action.icon}</div>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QuickActions
