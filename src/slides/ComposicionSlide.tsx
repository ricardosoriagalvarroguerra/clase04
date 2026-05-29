import { ComposicionExport } from '@/viz/ComposicionExport'
import './ContentSlides.css'

interface Props {
  isActive: boolean
}

export function ComposicionSlide({ isActive }: Props) {
  return (
    <div className="content" data-active={isActive}>
      <p className="content__eyebrow">Tema 3 · Balanza comercial</p>
      <h2 className="content__title">¿Qué vende y qué compra Argentina?</h2>
      <p className="content__lead">
        No da lo mismo <em>qué</em> se exporta. Argentina consigue casi todos sus
        dólares vendiendo <strong>naturaleza procesada</strong>: granos, aceites,
        carnes y, cada vez más, energía. Lo que importa, en cambio, es sobre todo
        lo que necesita para producir.
      </p>

      <ComposicionExport />

      <p className="content__footnote">
        <strong>Lo que compramos:</strong> a diferencia de lo que vendemos,
        Argentina importa principalmente <strong>insumos y piezas</strong> para
        la industria, maquinaria, combustibles y autos. Por eso, cuando la
        economía crece y las fábricas producen más, las importaciones suben casi
        automáticamente: es el germen de la falta de dólares.
      </p>
    </div>
  )
}
