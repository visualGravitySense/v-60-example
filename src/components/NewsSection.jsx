const NewsSection = () => {
  const newsData = [
    {
      date: '30. detsember 2025',
      title: 'Uued parkimisreeglid alates 01. jaanuar 2026',
      excerpt: 'Kogu kollasega tähistatud parkimisala on jälle ühistu kasutuses. Palun uuendage oma parkimiskaarte.'
    },
    {
      date: '15. detsember 2025',
      title: 'Üldkoosolek 20. jaanuaril 2026',
      excerpt: 'Kutsume kõiki ühistu liikmeid osalema üldkoosolekul, mis toimub 20. jaanuaril kell 18:00.'
    },
    {
      date: '10. detsember 2025',
      title: 'Talvine hooldustööde graafik',
      excerpt: 'Veebruaris toimuvad hooldustööd. Palun jälgige teadaandeid ja planeerige oma ajakava vastavalt.'
    }
  ]

  return (
    <section className="news-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Uudised ja teadaanded</h2>
          <a href="#all-news" className="view-all-link">Vaata kõiki →</a>
        </div>
        <div className="news-grid">
          {newsData.map((news, index) => (
            <article key={index} className="news-card">
              <div className="news-date">{news.date}</div>
              <h3 className="news-title">{news.title}</h3>
              <p className="news-excerpt">{news.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewsSection
