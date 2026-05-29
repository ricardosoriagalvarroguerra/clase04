import { BalanzaPagosComposicion } from '@/viz/BalanzaPagosComposicion'
import './ContentSlides.css'

interface Props {
  isActive: boolean
}

export function BalanzaPagosEjemploSlide({ isActive }: Props) {
  return (
    <div className="content" data-active={isActive}>
      <p className="content__eyebrow">Tema 2 · Balanza de pagos</p>
      <h2 className="content__title">La cuenta corriente argentina, con números</h2>
      <p className="content__lead">
        Tomemos un año concreto, <strong>2024</strong>, y abramos la cuenta
        corriente componente por componente. Así se ve, con datos reales, qué
        suma dólares y qué los resta: el comercio de bienes aporta, pero los{' '}
        <strong>intereses de la deuda y las utilidades giradas</strong> se llevan
        casi todo.
      </p>

      <BalanzaPagosComposicion />
    </div>
  )
}
