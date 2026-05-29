import './ContentSlides.css'

export function PreguntaBolsaSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Extra · una pregunta de la clase</p>
      <h2 className="content__title">¿Por qué las elecciones mueven tanto la bolsa?</h2>

      <p className="callout">
        Porque la bolsa no le pone precio al presente, sino al{' '}
        <strong>futuro que la gente espera</strong>. Y una elección puede cambiar
        ese futuro de un día para el otro.
      </p>
    </div>
  )
}
