import { useState } from 'react'
import Person from './Person/Person.jsx'
import Biography from './Biography/Biography.jsx'
import Wikipedia from './Wikipedia/Wikipedia.jsx'
import Feedback from './Feedback/Feedback.jsx'
import './App.css'

function App() {
  const [darkTheme, setDarkTheme] = useState(false)

  return (
    <div className={darkTheme ? 'app dark' : 'app'}>
      <header className="header">
        <a className="site-name" href="#person">Люди истории</a>

        <nav aria-label="Разделы страницы">
          <a href="#biography">Биография</a>
          <a href="#activity">Деятельность</a>
          <a href="#awards">Награды</a>
          <a href="#wikipedia">Википедия</a>
          <a href="#feedback">Обратная связь</a>
        </nav>

        <button onClick={() => setDarkTheme(!darkTheme)}>
          {darkTheme ? 'Светлая тема' : 'Тёмная тема'}
        </button>
      </header>

      <main className="content">
        <Person />
        <Biography />
        <Wikipedia />
        <Feedback />
      </main>
    </div>
  )
}

export default App
