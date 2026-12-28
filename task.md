## Декомпозиция монолитного React-приложения
### Задача - разбить большой монолитный код на модульные части React-приложения:
#### 1. Создать структуру:
- src/components/Navbar/ — для компонента навигации
- src/pages/ — для компонентов страниц (Home.jsx, About.jsx, Contacts.jsx)
- src/styles/ — для стилей.
#### 2. Компоненты:
- Вынести логику кнопок навигации в отдельный компонент Navbar
- Вынести каждую страницу (Home, About, Contacts) в отдельный файл в папке pages
- В App.jsx оставить только состояние (useState) и условный рендеринг.
#### 3. Стили:
- Объект styles удалить из JS
- Перенести все стили в CSS-файлы (обычные или CSS Modules)
- Реализовать эффект наведения (hover) через CSS :hover, убрав обработчики onMouseOver/onMouseOut из JS.
#### 4. Оптимизация:
- Заменить условный рендеринг {currentSection === 'home' && <Home />} на использование массива или объекта для отображения страниц (продвинутый уровень), либо просто оставить как есть, но с правильными импортами.

## ВАЖНЫЕ ОГРАНИЧЕНИЯ ‼️
- НЕЛЬЗЯ применять сторонние библиотеки для React (react-roter-dom и т.п.)
<br><br>
### Исходный код

```js
const Home = () => {
  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.headerH1}>Добро пожаловать в Академию Кода</h1>
      <p style={styles.textP}>Мы обучаем современным технологиям с нуля до PRO.</p>
      
      <div style={styles.grid}>
        {/* Карточка 1 */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>React JS</h3>
          <p style={styles.cardText}>Изучите создание SPA приложений и работу с состоянием.</p>
          <button style={styles.btn}>Подробнее</button>
        </div>
        {/* Карточка 2 */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>CSS & Layouts</h3>
          <p style={styles.cardText}>Освойте верстку, Flexbox, Grid и адаптивность.</p>
          <button style={styles.btn}>Подробнее</button>
        </div>
        {/* Карточка 3 */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>JavaScript Core</h3>
          <p style={styles.cardText}>База языка: типы данных, замыкания, асинхронность.</p>
          <button style={styles.btn}>Подробнее</button>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.headerH1}>О нашей Академии</h1>
      <p style={styles.textP}>
        Мы — команда опытных разработчиков, которые верят, что программирование должно быть понятным. 
        Наша миссия — дать студентам не просто синтаксис, а инженерное мышление.
      </p>
      <div style={{ marginTop: '20px', padding: '20px', background: '#f0f0f0', borderRadius: '8px' }}>
        <h3 style={{ marginBottom: '10px' }}>Наши принципы:</h3>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
          <li style={styles.textP}>Практика важнее теории</li>
          <li style={styles.textP}>Разбор реальных ошибок</li>
          <li style={styles.textP}>Поддержка на каждом этапе</li>
        </ul>
      </div>
    </div>
  );
};

const Contacts = () => {
  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.headerH1}>Контакты</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={styles.contactItem}>
          <strong>Адрес:</strong> г. Москва, ул. Программистов, д. 1
        </div>
        <div style={styles.contactItem}>
          <strong>Телефон:</strong> +7 (999) 000-00-00
        </div>
        <div style={styles.contactItem}>
          <strong>Email:</strong> info@academy-code.ru
        </div>
        <div style={styles.contactItem}>
          <strong>Соцсети:</strong> Telegram, VK, YouTube
        </div>
      </div>
      <div style={{ marginTop: '30px', padding: '15px', background: '#ffebee', borderRadius: '8px' }}>
        <p style={{ margin: 0, color: '#c62828' }}>
          💡 <strong>Важно:</strong> Для связи лучше использовать Telegram — отвечаем быстрее всего!
        </p>
      </div>
    </div>
  );
};

// --- ГЛОБАЛЬНЫЕ СТИЛИ (как если бы это был styles.css, но внутри JS) ---
const styles = {
  app: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    margin: 0,
    padding: 0,
    backgroundColor: '#f4f4f9',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  nav: {
    background: '#2c3e50',
    padding: '1rem 2rem',
    marginBottom: '2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  navButtons: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  btn: {
    padding: '10px 20px',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    transition: 'all 0.2s',
    color: '#fff',
    backgroundColor: '#3498db',
  },
  btnActive: {
    backgroundColor: '#2980b9',
    opacity: 0.7,
    cursor: 'default',
  },
  btnHover: {
    backgroundColor: '#2980b9',
  },
  pageContainer: {
    padding: '2rem',
    maxWidth: '1000px',
    margin: '0 auto',
    width: '100%',
  },
  headerH1: {
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  textP: {
    color: '#555',
    lineHeight: '1.6',
    fontSize: '1.1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  },
  card: {
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    borderLeft: '5px solid #3498db',
  },
  cardTitle: {
    color: '#2c3e50',
    marginBottom: '10px',
  },
  cardText: {
    color: '#7f8c8d',
    marginBottom: '15px',
    fontSize: '0.95rem',
  },
  contactItem: {
    padding: '10px',
    background: '#fff',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  },
};

// --- ОСНОВНОЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ ---
function App() {
  const [currentSection, setCurrentSection] = useState('home');

  const handleNavigation = (section) => {
    setCurrentSection(section);
  };

  return (
    <div style={styles.app}>
      {/* Навигация */}
      <nav style={styles.nav}>
        <div style={styles.navButtons}>
          <button
            onClick={() => handleNavigation('home')}
            style={{
              ...styles.btn,
              ...(currentSection === 'home' ? styles.btnActive : {}),
            }}
            onMouseOver={(e) => {
              if (currentSection !== 'home') e.target.style.backgroundColor = '#2980b9';
            }}
            onMouseOut={(e) => {
              if (currentSection !== 'home') e.target.style.backgroundColor = '#3498db';
            }}
          >
            Главная
          </button>

          <button
            onClick={() => handleNavigation('about')}
            style={{
              ...styles.btn,
              ...(currentSection === 'about' ? styles.btnActive : {}),
            }}
            onMouseOver={(e) => {
              if (currentSection !== 'about') e.target.style.backgroundColor = '#2980b9';
            }}
            onMouseOut={(e) => {
              if (currentSection !== 'about') e.target.style.backgroundColor = '#3498db';
            }}
          >
            О нас
          </button>

          <button
            onClick={() => handleNavigation('contacts')}
            style={{
              ...styles.btn,
              ...(currentSection === 'contacts' ? styles.btnActive : {}),
            }}
            onMouseOver={(e) => {
              if (currentSection !== 'contacts') e.target.style.backgroundColor = '#2980b9';
            }}
            onMouseOut={(e) => {
              if (currentSection !== 'contacts') e.target.style.backgroundColor = '#3498db';
            }}
          >
            Контакты
          </button>
        </div>
      </nav>

      {/* Контент */}
      <main>
        {currentSection === 'home' && <Home />}
        {currentSection === 'about' && <About />}
        {currentSection === 'contacts' && <Contacts />}
      </main>
      
      {/* Футер (опционально) */}
      <footer style={{ marginTop: 'auto', textAlign: 'center', padding: '1rem', color: '#777', fontSize: '0.9rem' }}>
        &copy; 2023 Академия Кода. Учебный проект.
      </footer>
    </div>
  );
}
export default App;
```
```