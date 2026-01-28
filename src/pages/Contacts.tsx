import { Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '../components/Forms/ContactForm'
import { Card } from '../components/UI/Card'
import './Contacts.css'

export default function Contacts() {
  return (
    <div className="container page">
      <header className="pageHeader">
        <h1 className="pageTitle">Контакты</h1>
        <p className="pageLead">Свяжитесь с нами — ответим быстро и предложим оптимальный план работ.</p>
      </header>

      <section className="contactsGrid" aria-label="Способы связи">
        <Card
          title="Email"
          description="Пишите — ответим в ближайшее время."
          footer={
            <a className="contactLink" href="mailto:Sashkamework@gmail.com">
              <Mail size={18} aria-hidden="true" /> Sashkamework@gmail.com
            </a>
          }
        />
        <Card
          title="Телефон"
          description="Удобно для быстрых уточнений и согласований."
          footer={
            <a className="contactLink" href="tel:+79956135081">
              <Phone size={18} aria-hidden="true" /> +7 995 613-50-81
            </a>
          }
        />
        <Card
          title="Адрес"
          description="Работаем по РФ, встречи — по договоренности."
          footer={
            <div className="contactMeta">
              <MapPin size={18} aria-hidden="true" /> Шарлыкское ш, д 1/2
            </div>
          }
        />
      </section>

      <section className="offer" aria-label="Спецпредложение">
        <div className="offerBadge">Спецпредложение</div>
        <h2 className="offerTitle">Скидка 15% на аудит процессов и автоматизацию</h2>
        <p className="offerText">
          Если вы планируете внедрение CRM, AI‑агентов или n8n‑сценариев — начнем с короткого аудита и дадим понятную
          дорожную карту.
        </p>
      </section>

      <section aria-label="Форма обратной связи">
        <ContactForm />
      </section>
    </div>
  )
}

