import './ContentSlides.css'
import './RestriccionExternaSlide.css'

const STEPS = [
  {
    n: '1',
    title: 'Aparece la desconfianza',
    text: 'Un disparador: dudas sobre el déficit, una elección, una sequía, vencimientos de deuda. La gente empieza a dudar del peso.',
  },
  {
    n: '2',
    title: 'Todos corren al dólar',
    text: 'Para protegerse, muchos quieren comprar dólares al mismo tiempo. La demanda se dispara de golpe; nadie quiere quedarse en pesos.',
  },
  {
    n: '3',
    title: 'Vuelan las reservas',
    text: 'El Banco Central vende reservas para frenar la suba. Pero si la desconfianza no para, los dólares se agotan rápido.',
  },
  {
    n: '4',
    title: 'Devaluación e inflación',
    text: 'Sin reservas para defenderlo, el dólar salta. Suben los precios, el Banco Central sube las tasas y el costo lo pagan los salarios.',
  },
]

export function CorridaSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Cómo se rompe · el momento de la crisis</p>
      <h2 className="content__title">Anatomía de una corrida cambiaria</h2>
      <p className="content__lead">
        Una <strong>corrida</strong> es el momento en que la confianza se rompe de
        golpe y todos quieren dólares a la vez. No es algo exótico: Argentina las
        vivió en 1989, 2001, 2018 y 2023. Casi siempre siguen la misma secuencia.
      </p>

      <div className="cycle">
        {STEPS.map((s, i) => (
          <div className="cycle__step" key={s.n}>
            <span className="cycle__n">{s.n}</span>
            <h3 className="cycle__title">{s.title}</h3>
            <p className="cycle__text">{s.text}</p>
            <span className="cycle__arrow" aria-hidden>{i === STEPS.length - 1 ? '' : '→'}</span>
          </div>
        ))}
      </div>

      <p className="content__footnote">
        Una corrida se frena solo de dos maneras: <strong>convenciendo</strong> a
        la gente de que el peso es confiable (con reservas, con un plan creíble) o{' '}
        <strong>por la fuerza</strong> de una devaluación que sincera el precio.
        Por eso la confianza, en una economía abierta, vale tanto como los dólares.
      </p>
    </div>
  )
}
