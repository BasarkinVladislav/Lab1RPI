import { useState } from 'react'
import './Wikipedia.css'

const articleTitle = 'Вирт, Никлаус'
const articleUrl = 'https://ru.wikipedia.org/wiki/' + encodeURIComponent(articleTitle.replaceAll(' ', '_'))

function Wikipedia() {
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // async позволяет использовать await: дождаться ответа сервера.
  async function loadArticle() {
    setLoading(true)
    setError('')
    setArticle(null)

    try {
      // Параметры запроса: какая статья нужна и в каком виде вернуть ответ.
      const parameters = new URLSearchParams({
        action: 'query',
        format: 'json',
        formatversion: '2',
        origin: '*', // Разрешает читать ответ с другого сайта (нашего).
        prop: 'extracts',
        exintro: '1', // Только вступление статьи.
        explaintext: '1', // Обычный текст без HTML-тегов.
        redirects: '1',
        titles: articleTitle,
      })

      // fetch отправляет запрос. await ждёт его завершения.
      const response = await fetch('https://ru.wikipedia.org/w/api.php?' + parameters)

      if (!response.ok) {
        throw new Error('Ошибка ответа сервера')
      }

      const data = await response.json() // Превращаем JSON в объект JavaScript.

      if (data.error || !data.query || !data.query.pages) {
        throw new Error('Неверный ответ API')
      }

      const page = data.query.pages[0] // Запрашивали одну статью — берём первую.

      if (!page || !page.extract) {
        throw new Error('Статья не найдена')
      }

      setArticle(page)
    } catch {
      // Сюда попадём, например, если нет интернета.
      setError('Не удалось загрузить статью. Проверьте интернет и попробуйте ещё раз.')
    } finally {
      // Выполняется и при успехе, и при ошибке.
      setLoading(false)
    }
  }

  return (
    <section className="wikipedia" id="wikipedia">
      <h2>04. Информация из Википедии</h2>
      <p>Нажмите кнопку, чтобы получить вступление статьи через API Википедии.</p>
      <button onClick={loadArticle} disabled={loading}>
        {loading ? 'Загрузка…' : 'Загрузить из Википедии'}
      </button>

      <div aria-live="polite" aria-busy={loading}>
        <p role="status">{loading ? 'Ждём ответ Википедии…' : ''}</p>
        {error && <p role="alert">{error}</p>}

        {/* && означает: показать разметку справа, если слева есть статья. */}
        {article && (
          <article>
            <h3>{article.title}</h3>
            <p className="wikipedia-text">{article.extract}</p>
            <p>
              Источник: {' '}
              <a
                href={articleUrl}
                target="_blank"
                rel="noreferrer"
              >
                Википедия — статья и её авторы
              </a>. Текст доступен по лицензии {' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
            </p>
          </article>
        )}
      </div>
    </section>
  )
}

export default Wikipedia
