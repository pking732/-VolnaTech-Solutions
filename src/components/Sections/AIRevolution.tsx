import { motion } from 'framer-motion'
import { BrainCircuit, Shield, Timer, Workflow } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../UI/Button'
import './AIRevolution.css'

const points = [
  { icon: Timer, title: 'Скорость', text: 'AI‑агенты ускоряют рутину: ответы, классификацию, подсказки, отчеты.' },
  { icon: Shield, title: 'Контроль', text: 'Ограничения доступа, логирование, сценарии ошибок и качество данных.' },
  { icon: Workflow, title: 'Оркестрация', text: 'n8n связывает CRM, почту, мессенджеры и внутренние сервисы.' },
] as const

export function AIRevolution() {
  const navigate = useNavigate()

  return (
    <section className="ai" aria-label="AI и автоматизация">
      <div className="container aiInner">
        <motion.div
          className="aiHead"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="aiBadge">
            <BrainCircuit size={16} aria-hidden="true" /> AI‑революция в процессах
          </div>
          <h2 className="aiTitle">Внедряем AI‑агентов и автоматизацию, которые реально работают</h2>
          <p className="aiLead">
            Не просто «прикручиваем ИИ», а строим систему: данные, сценарии, контроль качества и измеримые метрики.
          </p>
          <div className="aiActions">
            <Button variant="primary" size="lg" onClick={() => navigate('/contacts')}>
              Получить консультацию
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/portfolio')}>
              Примеры проектов
            </Button>
          </div>
        </motion.div>

        <div className="aiGrid">
          {points.map((p, idx) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.title}
                className="aiCard"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.04 }}
              >
                <div className="aiIcon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <div className="aiCardTitle">{p.title}</div>
                <div className="aiCardText">{p.text}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

