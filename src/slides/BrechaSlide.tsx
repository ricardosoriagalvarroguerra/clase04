import { Brecha } from '@/viz/Brecha'
import './ContentSlides.css'

interface Props {
  isActive: boolean
}

export function BrechaSlide({ isActive }: Props) {
  return (
    <div className="content" data-active={isActive}>
      <p className="content__eyebrow">Tema 5 · Regímenes cambiarios</p>
      <h2 className="content__title">Los “muchos dólares”: cepo y brecha</h2>
      <p className="content__lead">
        En casi todo el mundo hay <em>un</em> precio del dólar. En Argentina,
        durante los años de <strong>cepo</strong> (control de cambios), hubo
        varios a la vez. Cuando el Estado limita quién puede comprar el dólar
        oficial, aparece un mercado paralelo más caro: esa diferencia es la{' '}
        <strong>brecha cambiaria</strong>.
      </p>

      <Brecha />

      <p className="content__footnote">
        Algunos de los dólares que llegaron a convivir: el <strong>oficial</strong>{' '}
        (para comercio), el <strong>blue</strong> (informal), el <strong>MEP</strong> y
        el <strong>“contado con liqui”</strong> (legales, vía bonos) y el{' '}
        <strong>tarjeta</strong> (para gastos en el exterior). Tantos precios para
        una misma moneda son la señal de que algo no funciona bien.
      </p>
    </div>
  )
}
