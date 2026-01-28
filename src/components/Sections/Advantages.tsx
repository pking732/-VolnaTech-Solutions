import { motion } from 'framer-motion'
import { CheckCircle2, Gauge, ShieldCheck, Wand2 } from 'lucide-react'
import { Card } from '../UI/Card'
import './Advantages.css'

const advantages = [
  { icon: Gauge, title: 'Быстрый старт', text: 'Собираем прототип, согласуем UX и выходим в разработку без лишних пауз.' },
  { icon: ShieldCheck, title: 'Надежные интеграции', text: 'Продумываем ошибки, ретраи и мониторинг — чтобы ничего не падало.' },
  { icon: Wand2, title: 'Автоматизация', text: 'n8n‑сценарии и AI‑агенты разгружают команду и ускоряют операции.' },
  { icon: CheckCircle2, title: 'Прозрачность', text: 'Понятные этапы, статусы, согласования и документация по результату.' },
] as const

export function Advantages() {
  return (
    <section className="section" aria-label="Преимущества">
      <div className="container sectionInner">
        <div className="sectionHead">
          <h2 className="sectionTitle">Почему с нами удобно</h2>
          <p className="sectionLead">
            Работаем как продуктовая команда: дизайн, разработка, интеграции и поддержка — в одном контуре.
          </p>
        </div>

        <div className="advGrid">
          {advantages.map((a, idx) => {
            const Icon = a.icon
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.04 }}
              >
                <Card
                  title={a.title}
                  description={a.text}
                  footer={
                    <span className="advFoot">
                      <Icon size={18} aria-hidden="true" /> Сфокусированы на результате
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

