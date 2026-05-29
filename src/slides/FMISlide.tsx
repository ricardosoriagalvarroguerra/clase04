import './ContentSlides.css'
import './FMISlide.css'

interface Milestone {
  year: string
  title: string
  text: string
}

const MILESTONES: Milestone[] = [
  {
    year: '1956',
    title: 'Argentina entra al FMI',
    text: 'El país se suma al organismo creado tras la Segunda Guerra para asistir a economías con problemas de dólares.',
  },
  {
    year: '2001',
    title: 'Crisis y default',
    text: 'Estalla la Convertibilidad. Argentina entra en la mayor cesación de pagos de su historia. El FMI queda en el centro de la polémica.',
  },
  {
    year: '2006',
    title: 'Cancelación total',
    text: 'El gobierno paga de una vez toda la deuda con el FMI (≈ US$ 9.500 millones) para “sacárselo de encima”.',
  },
  {
    year: '2018',
    title: 'El préstamo récord',
    text: 'Ante una nueva corrida, se acuerda el mayor crédito de la historia del FMI: unos US$ 57.000 millones. La deuda vuelve al centro de la escena.',
  },
  {
    year: '2022',
    title: 'Nuevo acuerdo',
    text: 'Se renegocian los vencimientos de aquel préstamo: un programa con metas de reservas y de déficit fiscal.',
  },
  {
    year: '2025',
    title: 'Otro programa más',
    text: 'Un nuevo acuerdo aporta dólares para reforzar reservas. La relación con el FMI sigue marcando la política económica.',
  },
]

export function FMISlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Tema 6 · El Banco Central y el mundo</p>
      <h2 className="content__title">Argentina y el FMI: 70 años de idas y vueltas</h2>
      <p className="content__lead">
        Cuando a un país se le acaban los dólares, puede pedirlos prestados. El
        prestamista de última instancia del mundo es el <strong>Fondo Monetario
        Internacional</strong>. Argentina es uno de sus clientes más antiguos —y
        más repetidos: el endeudamiento externo es la otra cara de la falta
        crónica de dólares.
      </p>

      <ol className="timeline">
        {MILESTONES.map((m) => (
          <li className="timeline__item" key={m.year}>
            <span className="timeline__year">{m.year}</span>
            <span className="timeline__dot" aria-hidden />
            <div className="timeline__body">
              <h3 className="timeline__title">{m.title}</h3>
              <p className="timeline__text">{m.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
