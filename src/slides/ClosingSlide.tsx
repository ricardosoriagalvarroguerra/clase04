import { temas } from '@/data/temas'
import './ClosingSlide.css'

export function ClosingSlide() {
  return (
    <div className="closing">
      <header className="closing__header">
        <p className="closing__eyebrow">Cierre · lo que nos llevamos</p>
        <h2 className="closing__title">Seis piezas, una sola idea</h2>
        <p className="closing__lead">
          Una economía abierta vive de los dólares que consigue afuera. La
          balanza de pagos los registra, la balanza comercial es su fuente
          principal, el tipo de cambio es su precio y el Banco Central los
          administra. Cuando esos dólares faltan, todo lo demás se tensa.
        </p>
      </header>

      <div className="closing__grid">
        {temas.map((t) => (
          <div className="closing__item" key={t.id}>
            <span className="closing__item-n">T{t.number}</span>
            <div className="closing__item-body">
              <p className="closing__item-q">{t.topic}</p>
              <p className="closing__item-vs">{t.oneLine}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="closing__challenge">
        <p className="closing__challenge-q">
          El ejercicio que se llevan: seguir una noticia económica de esta semana.
        </p>
        <p className="closing__challenge-a">
          Cuando lean “se devaluó el peso”, “cayeron las reservas” o “hubo
          superávit comercial”, traten de ubicar de qué pieza están hablando y
          qué efecto tiene sobre las demás. Si pueden armar esa cadena, ya
          entienden la economía abierta.
        </p>
      </div>
    </div>
  )
}
