import './ContentSlides.css'

export function BolsaEscenariosSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Extra · lo que mira el mercado</p>
      <h2 className="content__title">Una elección, dos futuros posibles</h2>
      <p className="content__lead">
        Los analistas arman <strong>escenarios</strong> según el resultado y
        mueven la plata según cuál ven más probable. Simplificado, hay dos
        extremos.
      </p>

      <div className="compare">
        <div className="compare__col compare__col--accent">
          <span className="compare__tag">Resultado que da confianza</span>
          <h3 className="compare__head">Sube todo</h3>
          <p className="compare__body">
            Si el mercado lee continuidad de un rumbo que le gusta:{' '}
            <strong>suben las acciones y los bonos</strong>, baja el riesgo país
            y se calma la presión sobre el dólar. El mundo se anima a prestar.
          </p>
        </div>
        <div className="compare__col">
          <span className="compare__tag">Resultado que genera dudas</span>
          <h3 className="compare__head">Cae todo</h3>
          <p className="compare__body">
            Si el resultado abre incertidumbre: <strong>caen acciones y
            bonos</strong>, salta el riesgo país y crece la corrida al dólar. El
            costo de financiarse se dispara.
          </p>
        </div>
      </div>

      <p className="content__footnote">
        Una elección no cambia la economía de un día para el otro: cambia las{' '}
        <strong>expectativas</strong>. Y en una economía abierta, las
        expectativas mueven el dólar, los bonos y la confianza.
      </p>
    </div>
  )
}
