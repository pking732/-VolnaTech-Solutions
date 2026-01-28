import { NavLink } from 'react-router-dom'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <div className="footerCol">
          <div className="footerBrand">VolnaTech Solutions</div>
          <p className="footerText">
            Разрабатываем веб‑приложения, внедряем CRM, подключаем AI‑агентов и автоматизируем процессы на n8n.
          </p>
        </div>

        <div className="footerCol">
          <div className="footerTitle">Контакты</div>
          <div className="footerText">
            <a className="footerLink" href="mailto:Sashkamework@gmail.com">
              Sashkamework@gmail.com
            </a>
            <a className="footerLink" href="tel:+79956135081">
              +7 995 613-50-81
            </a>
            <div className="footerMeta">ИНН: 561210518770</div>
            <div className="footerMeta">Шарлыкское ш, д 1/2</div>
          </div>
        </div>

        <div className="footerCol">
          <div className="footerTitle">Разделы</div>
          <div className="footerLinks">
            <NavLink className="footerLink" to="/">
              Главная
            </NavLink>
            <NavLink className="footerLink" to="/services">
              Услуги
            </NavLink>
            <NavLink className="footerLink" to="/portfolio">
              Проекты
            </NavLink>
            <NavLink className="footerLink" to="/contacts">
              Контакты
            </NavLink>
          </div>
        </div>
      </div>

      <div className="container footerBottom">
        <span className="footerMeta">© {new Date().getFullYear()} VolnaTech Solutions</span>
        <span className="footerMeta">Работаем по РФ • Современный стек • Чистый код</span>
      </div>
    </footer>
  )
}

