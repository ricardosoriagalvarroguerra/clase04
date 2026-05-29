import { temas } from '@/data/temas'
import './MapSlide.css'

interface Props {
  isActive: boolean
}

export function MapSlide({ isActive }: Props) {
  const goTo = (id: string) => {
    const el = document.querySelector(`[data-slide-id="${id}"]`)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="map" data-active={isActive}>
      <header className="map__header">
        <p className="map__eyebrow">El mapa de la clase</p>
        <h2 className="map__title">Cómo se conecta un país con el mundo</h2>
        <p className="map__lead">
          Seis piezas que encajan entre sí: qué significa una economía
          “abierta”, cómo se anota lo que intercambiamos con el exterior, cuánto
          vendemos y compramos, qué es el tipo de cambio y quién lo determina, y
          el papel del Banco Central. Tocá una pieza para entrar.
        </p>
      </header>

      <div className="map__grid">
        {temas.map((t) => (
          <button
            key={t.id}
            type="button"
            className="map__card"
            onClick={() => goTo(t.id)}
          >
            <span className="map__card-n">Tema {t.number}</span>
            <span className="map__card-topic">{t.topic}</span>
            <h3 className="map__card-q">{t.question}</h3>
            <span className="map__card-one">{t.oneLine}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
