import './ContentSlides.css'
import './RestriccionExternaSlide.css'

const STEPS = [
  {
    n: '1',
    title: 'La economía crece',
    text: 'Cuando hay actividad y consumo, se importa más: insumos, energía, autos. La demanda de dólares se dispara.',
  },
  {
    n: '2',
    title: 'Faltan dólares',
    text: 'Las exportaciones no alcanzan para cubrir tanta importación. Las reservas del Banco Central empiezan a caer.',
  },
  {
    n: '3',
    title: 'Hay que ajustar',
    text: 'Sin dólares, se devalúa o se frena la economía. El dólar sube, la inflación se acelera y los salarios reales caen.',
  },
  {
    n: '4',
    title: 'La economía se frena',
    text: 'Con recesión se importa menos, vuelve el superávit y se recomponen los dólares… para volver a empezar el ciclo.',
  },
]

export function RestriccionExternaSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Síntesis · La economía abierta argentina</p>
      <h2 className="content__title">La restricción externa: el ciclo del “pare y siga”</h2>
      <p className="content__lead">
        Todo lo que vimos hoy se junta en un solo problema argentino, que los
        economistas llaman <strong>restricción externa</strong>: cada vez que el
        país crece, se queda sin dólares. Marcelo Diamand lo describió hace medio
        siglo como un <strong>ciclo que se repite</strong>.
      </p>

      <div className="cycle">
        {STEPS.map((s, i) => (
          <div className="cycle__step" key={s.n}>
            <span className="cycle__n">{s.n}</span>
            <h3 className="cycle__title">{s.title}</h3>
            <p className="cycle__text">{s.text}</p>
            <span className="cycle__arrow" aria-hidden>{i === STEPS.length - 1 ? '↺' : '→'}</span>
          </div>
        ))}
      </div>

      <p className="content__footnote">
        Romper este ciclo —conseguir dólares de forma estable para poder crecer
        sin crisis— es, en el fondo, el gran desafío de la macroeconomía
        argentina. Por eso la economía abierta no es un tema técnico más: es el
        corazón de casi todas las discusiones del país.
      </p>
    </div>
  )
}
