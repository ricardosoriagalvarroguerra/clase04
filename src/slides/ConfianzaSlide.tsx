import './ContentSlides.css'

export function ConfianzaSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Antes de la corrida · el concepto base</p>
      <h2 className="content__title">El dinero, en el fondo, es confianza</h2>
      <p className="content__lead">
        Un billete es un papel: vale porque <strong>confiamos</strong> en que
        mañana otro lo va a aceptar a cambio de cosas. Toda la economía monetaria
        se apoya en esa creencia compartida. Y como depende de lo que la gente{' '}
        <em>espera</em>, las expectativas terminan moviendo la realidad.
      </p>

      <div className="cards cards--3">
        <div className="card">
          <span className="card__icon" aria-hidden>🤝</span>
          <h3 className="card__title">Vale porque lo creemos</h3>
          <p className="card__text">
            Aceptamos pesos porque suponemos que los demás también los van a
            aceptar. Si esa confianza se debilita, la gente busca refugio en algo
            que crea más firme: casi siempre, el <strong>dólar</strong>.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>🔮</span>
          <h3 className="card__title">Las expectativas se cumplen solas</h3>
          <p className="card__text">
            Si todos creen que el dólar va a subir, salen a comprarlo… y con eso
            lo hacen subir. Es una <strong>profecía autocumplida</strong>: lo que
            la gente espera que pase, ayuda a que pase.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>🏃</span>
          <h3 className="card__title">Por eso aparecen las corridas</h3>
          <p className="card__text">
            Cuando la confianza se rompe, todos quieren cubrirse al mismo tiempo.
            Lo que para uno solo sería prudente, hecho <strong>por todos a la
            vez</strong> se vuelve una estampida.
          </p>
        </div>
      </div>

      <p className="content__footnote">
        En una economía abierta, la confianza vale tanto como los dólares: un
        país puede tener un buen plan y sufrir igual si la gente deja de creerle
        —y sostenerse con pocas reservas si le creen. La economía no es solo
        números: también es psicología colectiva.
      </p>
    </div>
  )
}
