import { services } from '../data/services'
import { Card } from '../components/UI/Card'
import './Services.css'

export default function Services() {
  return (
    <div className="container page">
      <header className="pageHeader">
        <h1 className="pageTitle">Услуги</h1>
        <p className="pageLead">
          Собираем решения под задачи бизнеса: от MVP до корпоративных платформ, интеграций и автоматизации.
        </p>
      </header>

      <section aria-label="Список услуг" className="servicesGrid">
        {services.map((s) => (
          <Card
            key={s.id}
            title={s.title}
            description={s.description}
            footer={
              <div className="servicesMeta">
                <div className="servicesPrice">Стоимость: {s.price}</div>
                <ul className="servicesFeatures">
                  {s.features.map((f) => (
                    <li key={f}>{f}</li>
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

