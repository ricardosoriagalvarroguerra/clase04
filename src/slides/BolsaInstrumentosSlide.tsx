import './ContentSlides.css'

export function BolsaInstrumentosSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Extra · tres palabras</p>
      <h2 className="content__title">Acción, bono y riesgo país</h2>
      <p className="content__lead">
        Para leer cualquier noticia de mercado alcanza con entender tres cosas.
        Las tres miden, a su manera, cuánta <strong>confianza</strong> hay en el
        futuro del país.
      </p>

      <div className="cards cards--3">
        <div className="card">
          <span className="card__icon" aria-hidden>🏢</span>
          <h3 className="card__title">Acción</h3>
          <p className="card__text">
            Un pedacito de una empresa. Si se espera que gane más plata, su acción
            sube. El <strong>Merval</strong> es el promedio de las principales
            acciones argentinas (suelen pesar energía y bancos).
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>📜</span>
          <h3 className="card__title">Bono soberano</h3>
          <p className="card__text">
            Un préstamo al Estado: te promete devolverlo con intereses. Vale más
            cuando crece la chance de que efectivamente <strong>pague</strong>; vale
            menos si aparece el fantasma del default.
          </p>
        </div>
        <div className="card">
          <span className="card__icon" aria-hidden>🌡️</span>
          <h3 className="card__title">Riesgo país</h3>
          <p className="card__text">
            El termómetro de la desconfianza: cuánto interés extra exige el mundo
            para prestarle a Argentina. <strong>Sube = malo</strong> (más miedo a
            no cobrar); baja = el mundo confía más.
          </p>
        </div>
      </div>
    </div>
  )
}
