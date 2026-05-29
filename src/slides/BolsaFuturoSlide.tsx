import './ContentSlides.css'

export function BolsaFuturoSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Extra · la idea clave</p>
      <h2 className="content__title">La bolsa no mira el hoy: mira el mañana</h2>
      <p className="content__lead">
        Es la misma idea que vimos con el dólar: los precios se forman por{' '}
        <strong>expectativas</strong>. Lo que vale hoy una acción o un bono
        depende de lo que la gente cree que va a pasar mañana. La bolsa es, en el
        fondo, una gran apuesta sobre el futuro.
      </p>

      <ul className="points">
        <li><strong>Una elección define qué política económica viene:</strong> más o menos gasto, más o menos apertura, cómo se va a tratar la deuda y el dólar.</li>
        <li><strong>Eso cambia el futuro esperado</strong> de las empresas y del Estado: si les va a ir mejor o peor para ganar plata y para pagar lo que deben.</li>
        <li><strong>El precio se ajusta al instante:</strong> por eso el mercado se mueve antes y justo después de votar, aunque todavía no haya cambiado nada concreto.</li>
      </ul>

      <p className="content__footnote">
        En un país estable, una elección casi no mueve la bolsa: el futuro se ve
        parecido gane quien gane. En Argentina, donde los rumbos económicos son
        tan distintos según quién gobierne, cada elección reescribe el futuro
        esperado. Por eso acá impacta tanto.
      </p>
    </div>
  )
}
