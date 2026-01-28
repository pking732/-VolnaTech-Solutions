import { motion } from 'framer-motion'
import { ArrowRight, Bot, Boxes, Cable, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../UI/Card'
import { services } from '../../data/services'
import './ServicesPreview.css'

const iconById: Record<number, typeof Boxes> = {
  1: Boxes,
  2: Cable,
  3: Bot,
  4: Workflow,
}

export function ServicesPreview() {
  return (
    <section className="section" aria-label="Услуги">
      <div className="container sectionInner">
        <div className="sectionHead">
          <h2 className="sectionTitle">Что мы делаем</h2>
          <p className="sectionLead">Собираем решения, которые экономят время и превращают хаос процессов в систему.</p>
          <Link className="sectionLink" to="/services">
            Все услуги <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="cardsGrid">
          {services.slice(0, 4).map((it, idx) => {
            const Icon = iconById[it.id] ?? Boxes
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.04 }}
              >
                <Card
                  title={it.title}
                  description={it.description}
                  footer={
                    <span className="cardFootNote">
                      <Icon size={18} aria-hidden="true" /> Индивидуальная оценка сроков и бюджета
                    </span>
                  }
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

