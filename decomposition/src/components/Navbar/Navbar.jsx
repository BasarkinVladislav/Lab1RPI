import '../../styles/navbar.css'

// Эти два значения приходят из App через атрибуты компонента (props).
function Navbar({ currentSection, onNavigate }) {
  function handleNavigation(section) {
    onNavigate(section)
  }

  return (
    <nav className="navbar" aria-label="Страницы Академии">
      <div className="nav-buttons">
        <button
          className="button"
          onClick={() => handleNavigation('home')}
          disabled={currentSection === 'home'}
          aria-current={currentSection === 'home' ? 'page' : undefined}
        >
          Главная
        </button>

        <button
          className="button"
          onClick={() => handleNavigation('about')}
          disabled={currentSection === 'about'}
          aria-current={currentSection === 'about' ? 'page' : undefined}
        >
          О нас
        </button>

        <button
          className="button"
          onClick={() => handleNavigation('contacts')}
          disabled={currentSection === 'contacts'}
          aria-current={currentSection === 'contacts' ? 'page' : undefined}
        >
          Контакты
        </button>
      </div>
    </nav>
  )
}

export default Navbar
