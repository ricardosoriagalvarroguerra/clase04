import './IntroSlides.css'

interface Term {
  term: string
  def: string
}

const TERMS: Term[] = [
  {
    term: 'Divisa',
    def: 'Moneda extranjera aceptada en el comercio internacional. En la práctica argentina, el dólar.',
  },
  {
    term: 'Exportar / Importar',
    def: 'Vender al exterior (entran dólares) / comprarle al exterior (salen dólares).',
  },
  {
    term: 'Superávit / Déficit',
    def: 'Cuando entra más de lo que sale, hay superávit. Cuando sale más de lo que entra, déficit.',
  },
  {
    term: 'Tipo de cambio',
    def: 'El precio de una divisa en moneda local: cuántos pesos cuesta un dólar.',
  },
  {
    term: 'Devaluar / Apreciar',
    def: 'El dólar sube de precio (el peso vale menos) / el dólar baja (el peso vale más).',
  },
  {
    term: 'Reservas',
    def: 'Los dólares y el oro que guarda el Banco Central para pagar afuera y sostener el tipo de cambio.',
  },
  {
    term: 'Balanza de pagos',
    def: 'El registro contable de todo lo que un país intercambia con el resto del mundo.',
  },
  {
    term: 'Cepo',
    def: 'Restricciones del Estado para comprar dólares, también llamado control de cambios.',
  },
  {
    term: 'Brecha cambiaria',
    def: 'La diferencia entre el dólar oficial y el dólar libre, cuando conviven varios precios.',
  },
  {
    term: 'Default',
    def: 'Cuando un país no puede (o no quiere) pagar su deuda. Le cierra el acceso al crédito.',
  },
  {
    term: 'Restricción externa',
    def: 'Quedarse sin dólares para crecer: el problema crónico de la economía argentina.',
  },
]

export function GlosarioSlide() {
  return (
    <div className="intro">
      <p className="intro__eyebrow">Antes de empezar · once palabras</p>
      <h2 className="intro__title">El vocabulario mínimo</h2>
      <p className="intro__lead">
        Once términos que van a aparecer toda la clase. No hace falta
        memorizarlos: alcanza con reconocerlos cuando vuelvan a salir.
      </p>

      <dl className="intro__glossary">
        {TERMS.map((t) => (
          <div className="intro__gloss-row" key={t.term}>
            <dt className="intro__gloss-term">{t.term}</dt>
            <dd className="intro__gloss-def">{t.def}</dd>
          </div>
        ))}
      </dl>

      <p className="intro__footnote">
        Una idea para tener de fondo: casi todos estos términos giran alrededor
        de lo mismo —los dólares— porque el comercio mundial se mide en una
        moneda que no es la nuestra.
      </p>
    </div>
  )
}
