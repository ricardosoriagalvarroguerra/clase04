import './HomeSlide.css'

export function HomeSlide() {
  return (
    <div className="home">
      <div className="home__accent" />
      <p className="home__eyebrow">Maestría en Economía y Derecho · UBA</p>
      <h1 className="home__title">La economía abierta</h1>
      <p className="home__subtitle">
        Clase 04 · El país frente al resto del mundo
      </p>
      <p className="home__note">
        Ningún país vive solo. Compra y vende, presta y pide prestado, gana y
        gasta dólares. Hoy vamos a entender cómo se conecta una economía con el
        mundo: la balanza de pagos, la balanza comercial, el tipo de cambio y el
        papel del Banco Central. Sin fórmulas —con ideas y con la Argentina como
        ejemplo permanente.
      </p>
      <div className="home__footer">
        <span>Matias Mednik</span>
        <span className="home__footer-dot">·</span>
        <span>Ciclo 2026</span>
      </div>
    </div>
  )
}
