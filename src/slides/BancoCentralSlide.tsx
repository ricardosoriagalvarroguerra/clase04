import { Reservas } from '@/viz/Reservas'
import './ContentSlides.css'

interface Props {
  isActive: boolean
}

export function BancoCentralSlide({ isActive }: Props) {
  return (
    <div className="content" data-active={isActive}>
      <p className="content__eyebrow">Tema 6 · El Banco Central y el mundo</p>
      <h2 className="content__title">Reservas: la caja de dólares del país</h2>
      <p className="content__lead">
        Frente al exterior, el Banco Central es el <strong>guardián de los
        dólares</strong>: acumula reservas cuando entran y las usa cuando faltan.
        Con ellas hace tres cosas.
      </p>

      <ul className="points">
        <li><strong>Sostener el tipo de cambio:</strong> vende reservas si el dólar se dispara, las compra si sobran.</li>
        <li><strong>Pagar lo que se debe afuera:</strong> deuda, importaciones de energía, giros al FMI. Sin reservas, hay default o devaluación.</li>
        <li><strong>Dar confianza:</strong> muchas reservas calman al mercado; pocas encienden las corridas.</li>
      </ul>

      <Reservas />
    </div>
  )
}
