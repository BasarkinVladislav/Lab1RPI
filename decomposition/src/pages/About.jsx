import '../styles/pages.css'

function About() {
  return (
    <div className="page-container">
      <h1 className="page-title">О нашей Академии</h1>
      <p className="text">
        Мы — команда опытных разработчиков, которые верят, что программирование должно быть понятным.
        Наша миссия — дать студентам не просто синтаксис, а инженерное мышление.
      </p>

      <div className="principles">
        <h3 className="principles-title">Наши принципы:</h3>
        <ul className="principles-list">
          <li className="text">Практика важнее теории</li>
          <li className="text">Разбор реальных ошибок</li>
          <li className="text">Поддержка на каждом этапе</li>
        </ul>
      </div>
    </div>
  )
}

export default About
