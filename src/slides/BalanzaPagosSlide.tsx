import './ContentSlides.css'
import './BalanzaPagosSlide.css'

interface Props {
  isActive: boolean
}

export function BalanzaPagosSlide({ isActive }: Props) {
  return (
    <div className="content" data-active={isActive}>
      <p className="content__eyebrow">Tema 2 · Balanza de pagos</p>
      <h2 className="content__title">La contabilidad del país con el mundo</h2>
      <p className="content__lead">
        Pensémosla como el <strong>resumen bancario</strong> de un país frente al
        exterior: anota cada dólar que entra y cada dólar que sale durante un año.
        Se divide en dos grandes cuentas según el motivo del movimiento.
      </p>

      <div className="bop">
        <div className="bop__root">Balanza de pagos</div>
        <div className="bop__branches">
          <div className="bop__branch">
            <div className="bop__branch-head">
              <span className="bop__branch-name">Cuenta corriente</span>
              <span className="bop__branch-sub">El día a día: comercio e ingresos</span>
            </div>
            <ul className="bop__items">
              <li><strong>Bienes</strong> — lo que vendemos y compramos (la balanza comercial)</li>
              <li><strong>Servicios</strong> — turismo, fletes, software, regalías</li>
              <li><strong>Rentas</strong> — intereses de la deuda y utilidades de empresas</li>
              <li><strong>Transferencias</strong> — remesas, donaciones, ayuda</li>
            </ul>
          </div>
          <div className="bop__branch bop__branch--alt">
            <div className="bop__branch-head">
              <span className="bop__branch-name">Cuenta capital y financiera</span>
              <span className="bop__branch-sub">El dinero como inversión o deuda</span>
            </div>
            <ul className="bop__items">
              <li><strong>Inversión extranjera</strong> — empresas que invierten en el país</li>
              <li><strong>Préstamos</strong> — deuda que se toma o se paga afuera</li>
              <li><strong>Compra de dólares</strong> — ahorro que entra o se fuga</li>
              <li><strong>Organismos</strong> — desembolsos del FMI, Banco Mundial</li>
            </ul>
          </div>
        </div>
      </div>

      <p className="content__footnote">
        La regla de oro: las dos cuentas <strong>tienen que cerrar</strong>. Si un
        país gasta más dólares de los que gana (déficit de cuenta corriente),
        alguien se los tiene que prestar, o tiene que vender reservas. No hay
        magia: los dólares que faltan se piden, o se acaban.
      </p>
    </div>
  )
}
