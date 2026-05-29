import './ContentSlides.css'
import './MercadoDolarSlide.css'

export function MercadoDolarSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Antes del tipo de cambio · el concepto base</p>
      <h2 className="content__title">El dólar también tiene su mercado</h2>
      <p className="content__lead">
        El dólar es un bien más: su precio sale de la <strong>oferta y la
        demanda</strong>, como el de los tomates. De un lado están los que{' '}
        <em>traen</em> dólares al país; del otro, los que <em>se los llevan</em>.
        Quién pesa más, decide el precio.
      </p>

      <div className="mkt">
        <div className="mkt__side mkt__side--in">
          <div className="mkt__head">
            <span className="mkt__sign" aria-hidden>+</span>
            <div>
              <span className="mkt__tag">Oferta</span>
              <h3 className="mkt__title">Quiénes traen dólares</h3>
            </div>
          </div>
          <ul className="points">
            <li><strong>Exportadores</strong> — el campo, la energía, la industria que vende afuera</li>
            <li><strong>Inversiones</strong> que entran a instalarse en el país</li>
            <li><strong>Deuda nueva</strong> que se toma en el exterior</li>
            <li><strong>Turistas extranjeros</strong> que vienen a gastar acá</li>
          </ul>
        </div>
        <div className="mkt__side mkt__side--out">
          <div className="mkt__head">
            <span className="mkt__sign mkt__sign--neg" aria-hidden>−</span>
            <div>
              <span className="mkt__tag">Demanda</span>
              <h3 className="mkt__title">Quiénes se llevan dólares</h3>
            </div>
          </div>
          <ul className="points">
            <li><strong>Importadores</strong> — quienes compran insumos, autos, energía</li>
            <li><strong>Ahorristas</strong> que compran dólares para guardar</li>
            <li><strong>Turistas argentinos</strong> que viajan o gastan afuera</li>
            <li><strong>Pago de deuda</strong> y giro de ganancias al exterior</li>
          </ul>
        </div>
      </div>

      <p className="content__footnote">
        La idea que abre todo lo que sigue: cuando se demandan más dólares de los
        que entran, <strong>el precio del dólar tiende a subir</strong>. El
        gobierno puede dejarlo subir, vender reservas para frenarlo o poner
        restricciones (el cepo). Tipo de cambio, reservas, regímenes y brecha son
        respuestas distintas a esta misma tensión.
      </p>
    </div>
  )
}
