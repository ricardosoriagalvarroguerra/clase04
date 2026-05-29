import { TipoCambio } from '@/viz/TipoCambio'
import './ContentSlides.css'

interface Props {
  isActive: boolean
}

export function TipoCambioSlide({ isActive }: Props) {
  return (
    <div className="content" data-active={isActive}>
      <p className="content__eyebrow">Tema 4 · Tipo de cambio</p>
      <h2 className="content__title">El precio del dólar</h2>
      <p className="content__lead">
        El tipo de cambio es, simplemente, <strong>cuántos pesos cuesta un
        dólar</strong>. Parece un dato más, pero ordena toda la economía abierta:
        define si conviene exportar o importar y cuánto vale lo que ahorramos.
      </p>

      <div className="compare">
        <div className="compare__col compare__col--accent">
          <span className="compare__tag">Se devalúa · el dólar sube</span>
          <h3 className="compare__head">El peso vale menos</h3>
          <p className="compare__body">
            Exportar rinde más e importar se encarece. <strong>Gana el
            exportador; pierde quien consume importado y cobra en pesos.</strong>
          </p>
        </div>
        <div className="compare__col">
          <span className="compare__tag">Se aprecia · el dólar baja</span>
          <h3 className="compare__head">El peso vale más</h3>
          <p className="compare__body">
            Importar y viajar se abarata; exportar pierde atractivo. El “dólar
            barato” suele terminar en falta de dólares: el <strong>“atraso
            cambiario”.</strong>
          </p>
        </div>
      </div>

      <TipoCambio />
    </div>
  )
}
