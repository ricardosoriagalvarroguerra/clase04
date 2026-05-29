import { BalanzaComercial } from '@/viz/BalanzaComercial'
import './ContentSlides.css'

interface Props {
  isActive: boolean
}

export function BalanzaComercialSlide({ isActive }: Props) {
  return (
    <div className="content" data-active={isActive}>
      <p className="content__eyebrow">Tema 3 · Balanza comercial</p>
      <h2 className="content__title">¿Vendemos más de lo que compramos?</h2>
      <p className="content__lead">
        La balanza comercial es la parte más visible de la cuenta corriente:{' '}
        <strong>exportaciones menos importaciones</strong>. Es la principal
        fuente de dólares de Argentina, porque el campo y la energía venden
        afuera. Cuando esa cuenta se da vuelta, empiezan los problemas.
      </p>

      <BalanzaComercial />
    </div>
  )
}
