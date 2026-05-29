import './ContentSlides.css'

export function ConceptoSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Tema 1 · Abrir la economía</p>
      <h2 className="content__title">¿Qué significa una economía “abierta”?</h2>
      <p className="content__lead">
        Imaginemos un país que produce y consume todo adentro, sin comprar ni
        vender nada afuera: una <strong>economía cerrada</strong>. Existe en los
        manuales, casi no en la realidad. En el mundo real los países están{' '}
        <strong>abiertos</strong>: cruzan su frontera bienes, servicios y, sobre
        todo, dinero. Esa apertura es lo que estudiamos hoy.
      </p>

      <div className="compare">
        <div className="compare__col">
          <span className="compare__tag">Economía cerrada</span>
          <h3 className="compare__head">Vive de lo suyo</h3>
          <p className="compare__body">
            Produce solo lo que consume y consume solo lo que produce. No
            necesita dólares. Es un modelo de laboratorio: ningún país real
            funciona así.
          </p>
        </div>
        <div className="compare__col compare__col--accent">
          <span className="compare__tag">Economía abierta</span>
          <h3 className="compare__head">Vive con el mundo</h3>
          <p className="compare__body">
            Vende lo que le sobra, compra lo que le falta, recibe inversiones y
            toma deuda. Para todo eso necesita una moneda que el mundo acepte:{' '}
            <strong>dólares</strong>.
          </p>
        </div>
      </div>

      <div className="cards cards--3">
        <div className="card">
          <span className="card__icon" aria-hidden>📦</span>
          <h3 className="card__title">Bienes</h3>
          <p className="card__text">
            Cosas que se tocan y cruzan la aduana. Argentina exporta sobre todo{' '}
            <strong>alimentos y energía</strong>; importa insumos y maquinaria.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>🛎️</span>
          <h3 className="card__title">Servicios</h3>
          <p className="card__text">
            No se tocan, pero se cobran o pagan afuera: turismo, software,
            fletes. Viajar a Miami “importa” turismo y saca dólares.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>💵</span>
          <h3 className="card__title">Capitales</h3>
          <p className="card__text">
            Dinero que entra y sale como inversión, deuda o ahorro.{' '}
            <strong>Es el flujo más volátil de los tres.</strong>
          </p>
        </div>
      </div>
    </div>
  )
}
