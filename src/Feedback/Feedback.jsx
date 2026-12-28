import { useState } from 'react'
import './Feedback.css'

function Feedback() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    // По умолчанию форма перезагружает страницу. Отменяем это действие.
    event.preventDefault()

    // required проверяет пустые поля, а trim дополнительно убирает пробелы.
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice('Заполните все поля: одних пробелов недостаточно.')
      return
    }

    setNotice(name.trim() + ', форма заполнена!')
  }

  return (
    <section className="feedback" id="feedback">
      <h2>05. Обратная связь</h2>
      <p>Учебная форма: проверяет заполнение полей. Сообщения никуда не отправляются.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="feedback-name">Имя</label>
        <input
          id="feedback-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => { setName(event.target.value); setNotice('') }}
        />

        <label htmlFor="feedback-email">Email</label>
        <input
          id="feedback-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => { setEmail(event.target.value); setNotice('') }}
        />

        <label htmlFor="feedback-message">Сообщение</label>
        <textarea
          id="feedback-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(event) => { setMessage(event.target.value); setNotice('') }}
        />

        <button type="submit">Проверить форму</button>
      </form>

      <p className="feedback-notice" role="status">{notice}</p>
    </section>
  )
}

export default Feedback
