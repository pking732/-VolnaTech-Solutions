import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import './Reviews.css'

const reviews = [
  {
    name: 'Руководитель продукта',
    text: '«Команда быстро разобралась в процессах и предложила понятную архитектуру. Запустились в срок и без сюрпризов.»',
  },
  {
    name: 'Операционный директор',
    text: '«Автоматизация на n8n сняла ручную рутину, а AI‑ассистент ускорил обработку обращений. Эффект заметен сразу.»',
  },
  {
    name: 'Владелец бизнеса',
    text: '«Важно, что все прозрачно: этапы, статусы, результаты. Получили систему, которую удобно развивать дальше.»',
  },
] as const

export function Reviews() {
  return (
    <section className="section" aria-label="Отзывы">
      <div className="container sectionInner">
        <div className="sectionHead">
          <h2 className="sectionTitle">Отзывы клиентов</h2>
          <p className="sectionLead">Ценим доверие и строим долгосрочные партнерства.</p>
        </div>

        <div className="reviewsGrid">
          {reviews.map((r, idx) => (
            <motion.figure
              key={r.name}
              className="review"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.04 }}
            >
              <div className="reviewIcon" aria-hidden="true">
                <Quote size={18} />
              </div>
              <blockquote className="reviewText">{r.text}</blockquote>
              <figcaption className="reviewName">{r.name}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

