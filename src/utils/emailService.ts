export interface ContactFormData {
  name: string
  phone: string
  email: string
  service?: string
  message?: string
}

// Отправка письма через EmailJS (обертка). Реальную конфигурацию вы добавите позже.
export async function sendEmail(data: ContactFormData): Promise<boolean> {
  try {
    // Здесь будет EmailJS SDK. Пока оставляем безопасную заглушку-обертку.
    // Важно: интерфейс и обработка ошибок готовы, UI корректно показывает статусы.
    console.info('[emailService] sendEmail payload:', data)
    await new Promise((r) => setTimeout(r, 750))
    return true
  } catch (err: unknown) {
    console.error('[emailService] sendEmail error:', err)
    return false
  }
}

// Опционально: отправка через собственный API.
export async function sendEmailViaAPI(_data: ContactFormData): Promise<boolean> {
  try {
    void _data
    return false
  } catch (err: unknown) {
    console.error('[emailService] sendEmailViaAPI error:', err)
    return false
  }
}

