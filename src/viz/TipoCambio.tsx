import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import './viz.css'
import './TipoCambio.css'

// Tema 4 · Tipo de cambio
// Cuántos pesos cuesta un dólar (tipo de cambio oficial, promedio anual).
// El eje vertical es logarítmico: cada escalón hacia arriba multiplica por
// diez. Es la única forma de mostrar en un solo gráfico que el dólar pasó de
// valer ~4 pesos a más de 1.000 en poco más de una década.
// Cifras aproximadas a partir del BCRA y fuentes públicas. Fines didácticos.

interface Point { year: number; ars: number }

const DATA: Point[] = [
  { year: 2011, ars: 4.1 },
  { year: 2012, ars: 4.6 },
  { year: 2013, ars: 5.5 },
  { year: 2014, ars: 8.1 },
  { year: 2015, ars: 9.3 },
  { year: 2016, ars: 14.8 },
  { year: 2017, ars: 16.6 },
  { year: 2018, ars: 28.1 },
  { year: 2019, ars: 48 },
  { year: 2020, ars: 70 },
  { year: 2021, ars: 95 },
  { year: 2022, ars: 130 },
  { year: 2023, ars: 296 },
  { year: 2024, ars: 920 },
  { year: 2025, ars: 1480 },
]

interface Episode { year: number; label: string; note: string }

const EPISODES: Episode[] = [
  { year: 2015, label: 'Fin del “cepo”', note: 'Se liberó la compra de dólares y el oficial saltó de ~9 a ~13 pesos. El dólar que estaba contenido se sinceró de golpe.' },
  { year: 2018, label: 'Corrida cambiaria', note: 'En meses el dólar pasó de 18 a casi 40 pesos. Cuando el capital se va, el tipo de cambio se dispara y arrastra a los precios.' },
  { year: 2019, label: 'Vuelve el cepo', note: 'Para frenar la sangría de reservas se restringió otra vez la compra de dólares. Aparecen los “varios dólares” (oficial, blue, MEP).' },
  { year: 2023, label: 'Devaluación del 118%', note: 'El nuevo gobierno llevó el oficial de ~370 a ~800 pesos en un día. Se corrige el atraso, pero el costo lo pagan los salarios.' },
  { year: 2025, label: 'Un dólar ≈ 1.480', note: 'En 14 años el dólar se multiplicó por más de 350. La devaluación crónica es la cara monetaria de la falta de dólares.' },
]

export function TipoCambio() {
  const [selected, setSelected] = useState<number>(2023)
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

    const margin = { top: 28, right: 20, bottom: 36, left: 50 }
    const width = size.w - margin.left - margin.right
    const height = size.h - margin.top - margin.bottom

    const g = svg.attr('viewBox', `0 0 ${size.w} ${size.h}`).append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const x = d3.scaleLinear().domain([2011, 2025]).range([0, width])
    const y = d3.scaleLog().domain([3, 2000]).range([height, 0])

    const ticks = [10, 100, 1000]
    g.append('g').attr('class', 'viz-grid').selectAll('line')
      .data(ticks).enter().append('line')
      .attr('x1', 0).attr('x2', width).attr('y1', (d) => y(d)).attr('y2', (d) => y(d))

    g.append('g').attr('class', 'viz-axis')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).tickValues([2011, 2013, 2015, 2017, 2019, 2021, 2023, 2025]).tickFormat((d) => String(d)).tickSize(0))
      .call((a) => a.select('.domain').remove())

    g.append('g').attr('class', 'viz-axis')
      .call(d3.axisLeft(y).tickValues(ticks).tickFormat((d) => `$${d}`).tickSize(0))
      .call((a) => a.select('.domain').remove())

    const line = d3.line<Point>().x((d) => x(d.year)).y((d) => y(d.ars)).curve(d3.curveMonotoneX)
    g.append('path').datum(DATA).attr('class', 'tc-viz__line').attr('d', line)

    g.selectAll('line.tc-viz__ep-line').data(EPISODES).enter().append('line')
      .attr('class', 'tc-viz__ep-line')
      .attr('x1', (d) => x(d.year)).attr('x2', (d) => x(d.year))
      .attr('y1', 0).attr('y2', height)
      .attr('data-active', (d) => (d.year === selected ? 'true' : 'false'))

    g.selectAll('circle.tc-viz__ep-dot').data(EPISODES).enter().append('circle')
      .attr('class', 'tc-viz__ep-dot')
      .attr('cx', (d) => x(d.year))
      .attr('cy', (d) => { const p = DATA.find((q) => q.year === d.year)!; return y(p.ars) })
      .attr('r', 5)
      .attr('data-active', (d) => (d.year === selected ? 'true' : 'false'))
      .style('cursor', 'pointer')
      .on('click', (_, d) => setSelected(d.year))

    g.selectAll('text.tc-viz__ep-label').data(EPISODES).enter().append('text')
      .attr('class', 'tc-viz__ep-label')
      .attr('x', (d) => x(d.year))
      .attr('y', (d) => { const p = DATA.find((q) => q.year === d.year)!; return y(p.ars) - 12 })
      .attr('text-anchor', (d) => (d.year === 2025 ? 'end' : 'middle'))
      .text((d) => d.label)
  }, [size, selected])

  const sel = EPISODES.find((e) => e.year === selected)!
  const point = DATA.find((d) => d.year === selected)!

  return (
    <div className="viz tc-viz">
      <p className="tc-viz__title">
        Cuántos pesos cuesta un dólar, 2011 – 2025 (oficial, promedio anual). Eje vertical logarítmico: cada marca multiplica por diez.
      </p>

      <div className="viz__chart" ref={wrapRef}>
        <svg ref={svgRef} width="100%" height={size.h} />
      </div>

      <div className="tc-viz__detail">
        <div className="tc-viz__detail-num">
          <span className="tc-viz__detail-year">{sel.year}</span>
          <span className="tc-viz__detail-val">≈ ${point.ars} por US$</span>
        </div>
        <div>
          <span className="tc-viz__detail-label">{sel.label}</span>
          <p className="tc-viz__detail-note">{sel.note}</p>
        </div>
      </div>

      <p className="viz__caption">
        Tocá cada hito. La línea casi nunca baja: el peso se devalúa de forma
        crónica. Por eso, en Argentina, “ahorrar” suele querer decir comprar
        dólares.
      </p>
    </div>
  )
}
