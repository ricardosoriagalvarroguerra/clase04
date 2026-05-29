import './ContentSlides.css'

export function ComercioSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Tema 1 · Abrir la economía</p>
      <h2 className="content__title">¿Por qué los países comercian?</h2>
      <p className="content__lead">
        Porque a todos les conviene. Ningún país produce todo, y ninguno lo hace
        todo igual de bien. La idea clave la formuló{' '}
        <strong>David Ricardo en 1817</strong> y se llama <strong>ventaja
        comparativa</strong>: a cada uno le conviene especializarse en lo que
        hace relativamente mejor, y comprar el resto.
      </p>

      <div className="compare">
        <div className="compare__col">
          <span className="compare__tag">Ventaja absoluta</span>
          <h3 className="compare__head">“Lo hago más barato”</h3>
          <p className="compare__body">
            Un país produce algo usando menos recursos que otro. Argentina
            produce alimentos con un costo bajísimo: tierra fértil, clima y
            escala. Tiene ventaja absoluta clara en el campo.
          </p>
        </div>
        <div className="compare__col compare__col--accent">
          <span className="compare__tag">Ventaja comparativa</span>
          <h3 className="compare__head">“Me conviene más”</h3>
          <p className="compare__body">
            Aunque un país fuera mejor en todo, no puede hacer todo a la vez.
            Le conviene dedicarse a lo que más rinde y <strong>comprar lo
            demás</strong>. Esa es la verdadera razón del comercio.
          </p>
        </div>
      </div>

      <div className="cards cards--2">
        <div className="card">
          <span className="card__icon" aria-hidden>🤝</span>
          <h3 className="card__title">El comercio no es una guerra</h3>
          <p className="card__text">
            No es que si uno gana, el otro pierde. Cuando dos países se
            especializan e intercambian, <strong>los dos terminan con más</strong>{' '}
            de lo que tendrían encerrados. La torta total crece.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>⚖️</span>
          <h3 className="card__title">Pero hay ganadores y perdedores</h3>
          <p className="card__text">
            Dentro de cada país, la apertura beneficia a unos sectores y golpea a
            otros (por ejemplo, una industria que no puede competir con la
            importada). De ahí nacen las grandes discusiones de política
            comercial.
          </p>
        </div>
      </div>
    </div>
  )
}
