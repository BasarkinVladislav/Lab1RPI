import { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contacts from './pages/Contacts.jsx'

function App() {
  // Запоминаем, какая страница сейчас открыта.
  const [currentSection, setCurrentSection] = useState('home')

  return (
    <div className="app">
      <Navbar currentSection={currentSection} onNavigate={setCurrentSection} />

      <main>
        {/* Показываем только страницу, название которой совпало. */}
        {currentSection === 'home' && <Home />}
        {currentSection === 'about' && <About />}
        {currentSection === 'contacts' && <Contacts />}
      </main>

      <footer className="footer">
        &copy; 2023 Академия Кода. Учебный проект.
      </footer>
    </div>
  )
}

export default App
