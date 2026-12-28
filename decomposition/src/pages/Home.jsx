import '../styles/pages.css'

function Home() {
  return (
    <div className="page-container">
      <h1 className="page-title">Добро пожаловать в Академию Кода</h1>
      <p className="text">Мы обучаем современным технологиям с нуля до PRO.</p>

      <div className="course-grid">
        <div className="card">
          <h3 className="card-title">React JS</h3>
          <p className="card-text">Изучите создание SPA приложений и работу с состоянием.</p>
          <button className="button">Подробнее</button>
        </div>

        <div className="card">
          <h3 className="card-title">CSS &amp; Layouts</h3>
          <p className="card-text">Освойте верстку, Flexbox, Grid и адаптивность.</p>
          <button className="button">Подробнее</button>
        </div>

        <div className="card">
          <h3 className="card-title">JavaScript Core</h3>
          <p className="card-text">База языка: типы данных, замыкания, асинхронность.</p>
          <button className="button">Подробнее</button>
        </div>
      </div>
    </div>
  )
}

export default Home
