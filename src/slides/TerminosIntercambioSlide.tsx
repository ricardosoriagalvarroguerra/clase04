import './ContentSlides.css'

export function TerminosIntercambioSlide() {
  return (
    <div className="content">
      <p className="content__eyebrow">Tema 3 · Balanza comercial</p>
      <h2 className="content__title">Términos de intercambio: el “viento” de los precios</h2>
      <p className="content__lead">
        Una cosa es <em>cuánto</em> vendemos y otra es a <em>qué precio</em>. Los
        términos de intercambio comparan el precio de lo que exportamos con el
        precio de lo que importamos. Como Argentina vende materias primas y
        compra industria y energía, sus dólares dependen mucho de precios que{' '}
        <strong>se deciden afuera</strong>.
      </p>

      <div className="compare">
        <div className="compare__col compare__col--accent">
          <span className="compare__tag">Mejoran · “viento de cola”</span>
          <h3 className="compare__head">La soja vale mucho</h3>
          <p className="compare__body">
            Cuando los precios de lo que vendemos suben (o baja lo que
            importamos), entran más dólares <strong>sin esfuerzo extra</strong>.
            Pasó en el boom de las materias primas de 2003-2011: viento de cola.
          </p>
        </div>
        <div className="compare__col">
          <span className="compare__tag">Empeoran · “viento de frente”</span>
          <h3 className="compare__head">Cae la soja, sube el petróleo</h3>
          <p className="compare__body">
            Si lo que vendemos se abarata y lo que compramos se encarece, hacen
            falta <strong>más toneladas</strong> para conseguir los mismos
            dólares. El país se empobrece sin haber hecho nada distinto.
          </p>
        </div>
      </div>

      <p className="content__footnote">
        Por eso una economía que depende de pocos productos es{' '}
        <strong>vulnerable</strong>: su suerte queda atada a precios que no
        controla. Diversificar lo que se exporta —más industria, más energía, más
        servicios— es, en el fondo, buscar protegerse de esos vientos.
      </p>
    </div>
  )
}
