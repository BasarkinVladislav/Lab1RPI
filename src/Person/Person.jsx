import './Person.css'

function Person() {
  return (
    <section className="person" id="person">
      <figure className="person-photo">
        <img
          src={import.meta.env.BASE_URL + 'Niklaus-Wirth.jpg'}
          alt="Портрет Никлауса Вирта"
          width="500"
          height="750"
        />
        <figcaption>
          Никлаус Вирт во время визита в Россию (Уральский университет, 2005 год) · {' '}
          <a href="https://commons.wikimedia.org/wiki/File:Niklaus_Wirth,_UrGU.jpg#/media/%D0%A4%D0%B0%D0%B9%D0%BB:Niklaus_Wirth,_UrGU.jpg">
            Wikimedia Commons
          </a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
        </figcaption>
      </figure>

      <div>
        <h1>Никлаус Вирт</h1>
        <p className="person-full-name">Никлаус Эмиль Вирт (Niklaus Emil Wirth)</p>
        <p>
          Никлаус Вирт — швейцарский программист и исследователь. Он известен как создатель языков программирования Pascal и Modula-2, а также как автор концепции "программирование как искусство".
        </p>
        <a
          href="https://ru.wikipedia.org/wiki/Вирт, Никлаус"
          target="_blank"
          rel="noreferrer"
        >
          Подробнее на Википедии ↗
        </a>
      </div>
    </section>
  )
}

export default Person
