import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import './viz.css'
import './BalanzaComercial.css'

// Tema 3 · Balanza comercial
// Exportaciones e importaciones de Argentina, en miles de millones de dólares.
// El área entre ambas líneas es el saldo comercial: verde cuando vendemos más
// de lo que compramos (superávit) y rojo cuando es al revés (déficit).
// Cifras anuales aproximadas a partir del Intercambio Comercial Argentino del
// INDEC. Redondeadas con fines didácticos.

interface Point { year: number; exp: number; imp: number }

const DATA: Point[] = [
  { year: 2011, exp: 84, imp: 74 },
  { year: 2012, exp: 80, imp: 67 },
  { year: 2013, exp: 76, imp: 74 },
  { year: 2014, exp: 68, imp: 65 },
  { year: 2015, exp: 57, imp: 60 },
  { year: 2016, exp: 58, imp: 56 },
  { year: 2017, exp: 59, imp: 67 },
  { year: 2018, exp: 62, imp: 65 },
  { year: 2019, exp: 65, imp: 49 },
  { year: 2020, exp: 55, imp: 42 },
  { year: 2021, exp: 78, imp: 63 },
  { year: 2022, exp: 88, imp: 81 },
  { year: 2023, exp: 67, imp: 74 },
  { year: 2024, exp: 80, imp: 61 },
]

interface Episode { year: number; label: string; note: string }

const EPISODES: Episode[] = [
  { year: 2011, label: 'Boom de la soja', note: 'Precios récord de las materias primas: exportaciones por encima de US$ 80 mil millones y superávit holgado.' },
  { year: 2015, label: 'Atraso cambiario', note: 'El dólar quedó “barato”: importar se volvió conveniente y la balanza pasó a déficit. Una señal clásica de falta de dólares en camino.' },
  { year: 2019, label: 'Recesión + devaluación', note: 'Cuando no hay dólares, se importa menos: la actividad cae, las importaciones se desploman y la balanza vuelve a superávit “por las malas”.' },
  { year: 2023, label: 'La sequía', note: 'La peor sequía en décadas hizo caer las exportaciones del campo: déficit de US$ 6.900 millones y crisis de reservas.' },
  { year: 2024, label: 'Récord de superávit', note: 'Rebote de exportaciones (+19%) y fuerte caída de importaciones por la recesión: superávit de US$ 18.900 millones, el mayor en años.' },
]

export function BalanzaComercial() {
  const [selected, setSelected] = useState<number>(2024)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState({ w: 720, h: 220 })

  useEffect(() => {
    if (!wrapRef.current) return
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const { width } = e.contentRect
        const h = Math.max(200, Math.min(Math.round(width * 0.34), window.innerHeight * 0.34, 380))
        setSize({ w: Math.max(320, Math.floor(width)), h })
      }
    })
    ro.observe(wrapRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const margin = { top: 28, right: 18, bottom: 36, left: 44 }
    const width = size.w - margin.left - margin.right
    const height = size.h - margin.top - margin.bottom

    const g = svg.attr('viewBox', `0 0 ${size.w} ${size.h}`).append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const x = d3.scaleLinear().domain([2011, 2024]).range([0, width])
    const y = d3.scaleLinear().domain([35, 92]).range([height, 0]).nice()

    g.append('g').attr('class', 'viz-grid').selectAll('line')
      .data(y.ticks(5)).enter().append('line')
      .attr('x1', 0).attr('x2', width).attr('y1', (d) => y(d)).attr('y2', (d) => y(d))

    g.append('g').attr('class', 'viz-axis')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).tickValues([2011, 2013, 2015, 2017, 2019, 2021, 2023]).tickFormat((d) => String(d)).tickSize(0))
      .call((a) => a.select('.domain').remove())

    g.append('g').attr('class', 'viz-axis')
      .call(d3.axisLeft(y).ticks(4).tickFormat((d) => `${d}`).tickSize(0))
      .call((a) => a.select('.domain').remove())

    // área del saldo: verde donde exp > imp, roja donde imp > exp
    const surplus = d3.area<Point>()
      .x((d) => x(d.year))
      .y0((d) => y(Math.min(d.exp, d.imp)))
      .y1((d) => y(d.exp))
      .curve(d3.curveMonotoneX)

    // recortamos por debajo/encima con dos áreas separadas usando clip por signo
    // Para simplicidad didáctica: un área verde (exp sobre imp) y otra roja (imp sobre exp).
    const expOverImp = DATA.map((d) => ({ ...d, exp: Math.max(d.exp, d.imp), imp: d.imp }))
    const impOverExp = DATA.map((d) => ({ ...d, exp: d.exp, imp: Math.max(d.exp, d.imp) }))

    const areaUp = d3.area<Point>().x((d) => x(d.year)).y0((d) => y(d.imp)).y1((d) => y(d.exp)).curve(d3.curveMonotoneX)
    g.append('path').datum(expOverImp).attr('class', 'bc-viz__area-surplus').attr('d', areaUp)
    const areaDown = d3.area<Point>().x((d) => x(d.year)).y0((d) => y(d.exp)).y1((d) => y(d.imp)).curve(d3.curveMonotoneX)
    g.append('path').datum(impOverExp).attr('class', 'bc-viz__area-deficit').attr('d', areaDown)
    void surplus

    const lineExp = d3.line<Point>().x((d) => x(d.year)).y((d) => y(d.exp)).curve(d3.curveMonotoneX)
    const lineImp = d3.line<Point>().x((d) => x(d.year)).y((d) => y(d.imp)).curve(d3.curveMonotoneX)
    g.append('path').datum(DATA).attr('class', 'bc-viz__line-exp').attr('d', lineExp)
    g.append('path').datum(DATA).attr('class', 'bc-viz__line-imp').attr('d', lineImp)

    // marcadores de episodios
    g.selectAll('line.bc-viz__ep-line').data(EPISODES).enter().append('line')
      .attr('class', 'bc-viz__ep-line')
      .attr('x1', (d) => x(d.year)).attr('x2', (d) => x(d.year))
      .attr('y1', 0).attr('y2', height)
      .attr('data-active', (d) => (d.year === selected ? 'true' : 'false'))

    g.selectAll('circle.bc-viz__ep-dot').data(EPISODES).enter().append('circle')
      .attr('class', 'bc-viz__ep-dot')
      .attr('cx', (d) => x(d.year))
      .attr('cy', (d) => { const p = DATA.find((q) => q.year === d.year)!; return y(p.exp) })
      .attr('r', 5)
      .attr('data-active', (d) => (d.year === selected ? 'true' : 'false'))
      .style('cursor', 'pointer')
      .on('click', (_, d) => setSelected(d.year))

    g.selectAll('text.bc-viz__ep-label').data(EPISODES).enter().append('text')
      .attr('class', 'bc-viz__ep-label')
      .attr('x', (d) => x(d.year))
      .attr('y', -4)
      .attr('text-anchor', (d) => (d.year === 2011 ? 'start' : d.year === 2024 ? 'end' : 'middle'))
      .text((d) => d.label)
  }, [size, selected])

  const sel = EPISODES.find((e) => e.year === selected)!
  const point = DATA.find((d) => d.year === selected)!
  const saldo = point.exp - point.imp

  return (
    <div className="viz bc-viz">
      <p className="bc-viz__title">
        Exportaciones e importaciones de Argentina, 2011 – 2024 (miles de millones de US$). El área marca el saldo: verde si vendemos más, rojo si compramos más.
      </p>

      <div className="bc-viz__legend">
        <span className="bc-viz__legend-item"><span className="bc-viz__swatch bc-viz__swatch--exp" /> Exportaciones</span>
        <span className="bc-viz__legend-item"><span className="bc-viz__swatch bc-viz__swatch--imp" /> Importaciones</span>
      </div>

      <div className="viz__chart" ref={wrapRef}>
        <svg ref={svgRef} width="100%" height={size.h} />
      </div>

      <div className="bc-viz__detail">
        <div className="bc-viz__detail-num">
          <span className="bc-viz__detail-year">{sel.year}</span>
          <span className={`bc-viz__detail-saldo ${saldo >= 0 ? 'is-pos' : 'is-neg'}`}>
            {saldo >= 0 ? 'Superávit' : 'Déficit'} de US$ {Math.abs(saldo)} mil millones
          </span>
        </div>
        <div>
          <span className="bc-viz__detail-label">{sel.label}</span>
          <p className="bc-viz__detail-note">{sel.note}</p>
        </div>
      </div>

      <p className="viz__caption">
        Tocá cada hito para ver qué pasó. Fijate un patrón argentino: muchas
        veces el superávit no llega porque exportamos más, sino porque, sin
        dólares, dejamos de importar y la economía se frena.
      </p>
    </div>
  )
}
