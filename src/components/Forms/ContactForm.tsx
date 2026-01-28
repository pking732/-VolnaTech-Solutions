import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { Button } from '../UI/Button'
import { Input } from '../UI/Input'
import type { ContactFormData } from '../../utils/emailService'
import { sendEmail } from '../../utils/emailService'
import './ContactForm.css'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const ruPhoneRegex = /^(?:\+7|7|8)\s?\(?\d{3}\)?\s?\d{3}[-\s]?\d{2}[-\s]?\d{2}$/

const schema: yup.ObjectSchema<ContactFormData> = yup
  .object({
    name: yup.string().required('Укажите имя').min(2, 'Минимум 2 символа'),
    phone: yup.string().required('Укажите телефон').matches(ruPhoneRegex, 'Введите телефон РФ в формате +7 (999) 123-45-67'),
    email: yup.string().required('Укажите email').email('Введите корректный email'),
    service: yup.string().optional(),
    message: yup.string().optional(),
  })
  .required()

const serviceOptions = ['Веб‑приложение', 'CRM‑внедрение', 'AI‑агенты', 'Автоматизация n8n', 'Аудит/сопровождение'] as const

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: yupResolver(schema),
    defaultValues: { name: '', phone: '', email: '', service: '', message: '' },
    mode: 'onTouched',
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('submitting')
    const ok = await sendEmail(data)
    if (ok) {
      setStatus('success')
      reset()
      return
    }
    setStatus('error')
  }

  return (
    <form className="contactForm" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="contactFormHead">
        <h2 className="contactFormTitle">Оставьте заявку</h2>
        <p className="contactFormLead">Опишите задачу — мы предложим подход, сроки и ориентир по бюджету.</p>
      </div>

      <div className="contactGrid">
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Имя" placeholder="Как к вам обращаться" error={errors.name?.message} />
          )}
        />

        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <Input {...field} label="Телефон" placeholder="+7 (999) 123-45-67" error={errors.phone?.message} />
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => <Input {...field} label="Email" placeholder="name@company.ru" error={errors.email?.message} />}
        />

        <Controller
          name="service"
          control={control}
          render={({ field }) => (
            <div className="field">
              <label className="fieldLabel" htmlFor="service">
                Услуга (опционально)
              </label>
              <select id="service" className="select" {...field}>
                <option value="">Выберите направление</option>
                {serviceOptions.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              {errors.service?.message ? <div className="fieldError">{errors.service.message}</div> : null}
            </div>
          )}
        />
      </div>

      <Controller
        name="message"
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            textarea
            label="Сообщение (опционально)"
            placeholder="Коротко опишите задачу, сроки и ожидания"
            error={errors.message?.message}
          />
        )}
      />

      {status === 'success' ? (
        <div className="formNotice formNoticeOk" role="status">
          Заявка отправлена. Мы свяжемся с вами в ближайшее время.
        </div>
      ) : status === 'error' ? (
        <div className="formNotice formNoticeErr" role="alert">
          Не удалось отправить заявку. Попробуйте еще раз или напишите нам на email.
        </div>
      ) : null}

      <div className="formActions">
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Отправляем…' : 'Отправить'}
        </Button>
        <div className="formHint">Нажимая «Отправить», вы соглашаетесь на обработку данных для связи.</div>
      </div>
    </form>
  )
}

