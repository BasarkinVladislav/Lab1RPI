import { useState } from 'react'
import './Biography.css'

function Biography() {
  const [showDetails, setShowDetails] = useState(false)
  const [showAwards, setShowAwards] = useState(false)

  return (
    <div className="biography">
      <section id="biography">
        <h2>01. Биография</h2>
        <p>
          В 1954 году поступил на факультет электроники <strong> Швейцарского федерального технологического института</strong>. 
          В 1960 году получил степень магистра.
        </p>
        <button
          onClick={() => setShowDetails(!showDetails)}
          aria-expanded={showDetails}
          aria-controls="biography-details"
        >
          {showDetails ? 'Скрыть детали' : 'Показать детали'}
        </button>

        {/* Блок скрыт, пока showDetails равно false. */}
        <div id="biography-details" hidden={!showDetails}>
          <p className="biography-details">
            В 1970 году создал язык программирования Паскаль. 
            В 1970-х годах разработал, вместе с Хоаром и Дейкстрой технологию 
            структурного программирования. Вышедшая в 1971 году статья Вирта 
            «Разработка программы методом пошагового уточнения» описала 
            и обосновала ставшую впоследствии классической методологию 
            разработки программного обеспечения «сверху вниз».
          </p>
        </div>
      </section>

      <section id="activity">
        <h2>02. Деятельность</h2>
        <p>Проекты, в разработке которых участвовал Никлаус Вирт:</p>
        <ul>
          <li>Ada —  язык программирования, созданный c целью сделать единый язык для встроенных систем.</li>
          <li>Pascal — язык программирования, используется для обучения программированию.</li>
          <li>Modula-2 — язык программирования, разработанный как улучшенная версия Pascal.</li>
          <li>Oberon — язык программирования, предназначенный для исполнения программ на одноимённой ОС</li>
        </ul>
      </section>

      <section id="awards">
        <h2>03. Награды</h2>
         
        <p>Дин получил награды за вклад в <strong>распределённые вычисления</strong>.</p>
        <button
          onClick={() => setShowAwards(!showAwards)}
          aria-expanded={showAwards}
          aria-controls="awards-list"
        >
          {showAwards ? 'Скрыть награды' : 'Показать награды'}
        </button>
        <ul id="awards-list" hidden={!showAwards}>
          <li>Премия Эмануэля Пиора — 1983, за выдающийся вклад в развитие информатики и систем обработки информации.</li>
          <li>Пре́мия Тью́ринга — 1984, вручаемая Ассоциацией вычислительной техники за выдающийся научно-технический вклад в этой области.</li>
          <li>Медаль «Пионер компьютерной техники» — 1984, вручается за выдающиеся достижения в компьютерных науках.</li>
        </ul>
      </section>
    </div>
  )
}

export default Biography
