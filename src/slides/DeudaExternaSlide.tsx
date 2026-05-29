import './ContentSlides.css'

export function DeudaExternaSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Antes del FMI · el concepto base</p>
      <h2 className="content__title">Deber en una moneda que no se imprime</h2>
      <p className="content__lead">
        Si a un país le faltan dólares, tiene una salida rápida: pedirlos
        prestados. Eso es la <strong>deuda externa</strong>. Suena igual que
        cualquier préstamo, pero hay una diferencia clave que lo cambia todo: no
        es lo mismo deber en pesos que deber en dólares.
      </p>

      <div className="compare">
        <div className="compare__col">
          <span className="compare__tag">Deuda en pesos</span>
          <h3 className="compare__head">El Estado los imprime</h3>
          <p className="compare__body">
            En el peor de los casos, el Banco Central puede emitir pesos para
            pagar. Es riesgoso (genera inflación), pero el país{' '}
            <strong>nunca se queda sin</strong> su propia moneda.
          </p>
        </div>
        <div className="compare__col compare__col--accent">
          <span className="compare__tag">Deuda en dólares</span>
          <h3 className="compare__head">Los dólares no se fabrican</h3>
          <p className="compare__body">
            Argentina no imprime dólares: los tiene que <strong>conseguir</strong>{' '}
            exportando o pidiendo más prestado. Si no los consigue, no puede
            pagar. Por eso la deuda en dólares es mucho más peligrosa.
          </p>
        </div>
      </div>

      <ul className="points">
        <li><strong>Intereses:</strong> tomar deuda no es gratis; hay que devolver más de lo que se pidió.</li>
        <li><strong>Vencimientos:</strong> la deuda tiene fechas. Cuando llega el día, hay que tener los dólares listos.</li>
        <li><strong>“Rollover”:</strong> a veces se paga una deuda tomando otra nueva. Funciona… mientras alguien siga prestando.</li>
        <li><strong>Default:</strong> cuando un país no puede (o no quiere) pagar. Pierde acceso al crédito y todo se encarece.</li>
      </ul>
    </div>
  )
}
