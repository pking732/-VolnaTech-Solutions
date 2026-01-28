import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../UI/Button'
import './Hero.css'

export function Hero() {
  const navigate = useNavigate()

  return (
    <section className="hero" aria-label="Первый экран">
      <div className="container heroInner">
        <motion.div
          className="heroLeft"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="heroBadge">
            <Sparkles size={16} aria-hidden="true" /> AI‑агенты • CRM • n8n
          </div>
          <h1 className="heroTitle">Разработка IT‑решений для роста бизнеса</h1>
          <p className="heroLead">
            Проектируем и внедряем веб‑приложения, подключаем CRM и автоматизацию, настраиваем AI‑агентов — чтобы процессы
            работали быстрее, а команда фокусировалась на результате.
          </p>

          <div className="heroActions">
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                document.getElementById('main')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Обсудить задачу <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/services')}>
              Посмотреть услуги
            </Button>
          </div>

          <div className="heroStats" aria-label="Коротко о нас">
            <div className="heroStat">
              <div className="heroStatNum">2–6</div>
              <div className="heroStatText">недель до первого результата</div>
            </div>
            <div className="heroStat">
              <div className="heroStatNum">24/7</div>
              <div className="heroStatText">мониторинг критичных интеграций</div>
            </div>
            <div className="heroStat">
              <div className="heroStatNum">ES2022</div>
              <div className="heroStatText">современный стек и производительность</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="heroRight"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
        >
          <div className="heroPanel">
            <div className="heroPanelTop">
              <div className="heroPanelDot heroPanelDotA" />
              <div className="heroPanelDot heroPanelDotB" />
              <div className="heroPanelDot heroPanelDotC" />
            </div>
            <div className="heroPanelBody">
              <div className="heroLine heroLineStrong" />
              <div className="heroLine" />
              <div className="heroLine" />
              <div className="heroGrid">
                <div className="heroChip">Web Apps</div>
                <div className="heroChip">CRM</div>
                <div className="heroChip">AI Agents</div>
                <div className="heroChip">n8n</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

