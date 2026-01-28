import { Card } from '../components/UI/Card'
import { portfolio } from '../data/portfolio'
import './Portfolio.css'

export default function Portfolio() {
  return (
    <div className="container page">
      <header className="pageHeader">
        <h1 className="pageTitle">Портфолио</h1>
        <p className="pageLead">
          Примеры проектов: продуктовые интерфейсы, CRM-интеграции, автоматизация и AI‑ассистенты для команд.
        </p>
      </header>

      <section className="portfolioGrid" aria-label="Проекты">
        {portfolio.map((p) => (
          <Card
            key={p.id}
            title={p.title}
            description={p.summary}
            footer={
              <div className="portfolioMeta">
                <div className="portfolioTags">
                  {p.stack.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="portfolioResults">
                  {p.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            }
          />
        ))}
      </section>
    </div>
  )
}

