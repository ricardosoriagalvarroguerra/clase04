import './ContentSlides.css'

export function RegimenesSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Tema 5 · Regímenes cambiarios</p>
      <h2 className="content__title">¿Quién pone el precio del dólar?</h2>
      <p className="content__lead">
        El tipo de cambio no aparece solo: alguien decide cómo se forma. Hay tres
        grandes formas de hacerlo, y cada una reparte de manera distinta la{' '}
        <strong>estabilidad</strong> y el <strong>riesgo</strong>. Argentina las
        probó todas.
      </p>

      <div className="cards cards--3">
        <div className="card">
          <span className="card__icon" aria-hidden>🔒</span>
          <h3 className="card__title">Tipo de cambio fijo</h3>
          <p className="card__text">
            El Estado fija el precio y se compromete a sostenerlo. Da
            previsibilidad y frena la inflación, pero ata las manos: si faltan
            dólares, defender el precio cuesta carísimo.
          </p>
          <p className="card__text">
            <strong>Argentina:</strong> la Convertibilidad (1991-2001), un peso =
            un dólar. Ordenó los precios… hasta que estalló.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>🌊</span>
          <h3 className="card__title">Tipo de cambio flotante</h3>
          <p className="card__text">
            El precio lo fija la oferta y la demanda, como cualquier mercado. El
            Banco Central no interviene. Es flexible y absorbe shocks, pero puede
            ser muy volátil de un día para el otro.
          </p>
          <p className="card__text">
            <strong>Ejemplos:</strong> el dólar en EE.UU. frente al euro, o el
            real brasileño. Casi nunca puro en la práctica.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>⚓</span>
          <h3 className="card__title">Flotación administrada</h3>
          <p className="card__text">
            El punto intermedio: el precio se mueve, pero el Banco Central
            interviene comprando o vendiendo para que no se dispare. Incluye los
            esquemas de “devaluación programada” (crawling peg) y los cepos.
          </p>
          <p className="card__text">
            <strong>Argentina:</strong> es el régimen más habitual de las últimas
            décadas, con sus controles de cambio.
          </p>
        </div>
      </div>

      <p className="content__footnote">
        No hay régimen perfecto: es siempre un intercambio. El tipo fijo compra
        estabilidad a cambio de rigidez; el flotante compra flexibilidad a cambio
        de volatilidad. La pregunta política es quién soporta cada costo.
      </p>
    </div>
  )
}
