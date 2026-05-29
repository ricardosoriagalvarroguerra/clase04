import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import './viz.css'
import './Brecha.css'

// Tema 5 · Los muchos dólares
// La "brecha cambiaria": cuánto más caro está el dólar libre (blue) que el
// dólar oficial, en %. Una brecha grande es la señal típica de un cepo: el
// Estado fija un precio oficial y el mercado paga otro mucho más alto.
// Valores aproximados de fin de año a partir de fuentes públicas. Didáctico.

interface Point { year: number; gap: number }

const DATA: Point[] = [
  { year: 2019, gap: 22 },
  { year: 2020, gap: 80 },
  { year: 2021, gap: 100 },
  { year: 2022, gap: 92 },
  { year: 2023, gap: 130 },
  { year: 2024, gap: 35 },
  { year: 2025, gap: 14 },
]

interface Episode { year: number; label: string; note: string }

const EPISODES: Episode[] = [
  { year: 2019, label: 'Vuelve el cepo', note: 'A fines de 2019 se restringe la compra de dólares. Apenas aparece el control, nace la brecha: el oficial y el “blue” se separan.' },
  { year: 2020, label: 'Pandemia', note: 'Con más emisión y más restricciones, la brecha llega a superar el 100%: el dólar libre vale más del doble que el oficial.' },
  { year: 2023, label: 'Pico de la brecha', note: 'Crisis, sequía y desconfianza: la brecha vuela. Convivían el dólar oficial, el blue, el MEP, el “contado con liqui”, el tarjeta…' },
  { year: 2024, label: 'Se empieza a cerrar', note: 'Con el ajuste y un oficial más alto, la brecha se desinfla: el dólar libre deja de ser tan distinto del oficial.' },
  { year: 2025, label: 'Casi sin brecha', note: 'Al levantarse buena parte del cepo, los distintos dólares casi convergen. La brecha chica es señal de un mercado más normalizado.' },
]

export function Brecha() {
  const [selected, setSelected] = useState<number>(2023)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState({ w: 720, h: 220 })

  useEffect(() => {
    if (!wrapRef.current) return
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const { width } = e.contentRect
        const h = Math.max(190, Math.min(Math.round(width * 0.32), window.innerHeight * 0.32, 360))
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

    const margin = { top: 26, right: 18, bottom: 34, left: 44 }
    const width = size.w - margin.left - margin.right
    const height = size.h - margin.top - margin.bottom

    const g = svg.attr('viewBox', `0 0 ${size.w} ${size.h}`).append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const x = d3.scaleLinear().domain([2019, 2025]).range([0, width])
    const y = d3.scaleLinear().domain([0, 140]).range([height, 0]).nice()

    g.append('g').attr('class', 'viz-grid').selectAll('line')
      .data(y.ticks(4)).enter().append('line')
      .attr('x1', 0).attr('x2', width).attr('y1', (d) => y(d)).attr('y2', (d) => y(d))

    g.append('g').attr('class', 'viz-axis')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).tickValues([2019, 2020, 2021, 2022, 2023, 2024, 2025]).tickFormat((d) => String(d)).tickSize(0))
      .call((a) => a.select('.domain').remove())

    g.append('g').attr('class', 'viz-axis')
      .call(d3.axisLeft(y).ticks(4).tickFormat((d) => `${d}%`).tickSize(0))
      .call((a) => a.select('.domain').remove())

    const area = d3.area<Point>().x((d) => x(d.year)).y0(height).y1((d) => y(d.gap)).curve(d3.curveMonotoneX)
    g.append('path').datum(DATA).attr('class', 'br-viz__area').attr('d', area)

    const line = d3.line<Point>().x((d) => x(d.year)).y((d) => y(d.gap)).curve(d3.curveMonotoneX)
    g.append('path').datum(DATA).attr('class', 'br-viz__line').attr('d', line)

    g.selectAll('circle.br-viz__ep-dot').data(EPISODES).enter().append('circle')
      .attr('class', 'br-viz__ep-dot')
      .attr('cx', (d) => x(d.year))
      .attr('cy', (d) => { const p = DATA.find((q) => q.year === d.year)!; return y(p.gap) })
      .attr('r', 5)
      .attr('data-active', (d) => (d.year === selected ? 'true' : 'false'))
      .style('cursor', 'pointer')
      .on('click', (_, d) => setSelected(d.year))

    g.selectAll('text.br-viz__ep-label').data(EPISODES).enter().append('text')
      .attr('class', 'br-viz__ep-label')
      .attr('x', (d) => x(d.year))
      .attr('y', (d) => { const p = DATA.find((q) => q.year === d.year)!; return y(p.gap) - 12 })
      .attr('text-anchor', (d) => (d.year === 2025 ? 'end' : d.year === 2019 ? 'start' : 'middle'))
      .text((d) => d.label)
  }, [size, selected])

  const sel = EPISODES.find((e) => e.year === selected)!
  const point = DATA.find((d) => d.year === selected)!

  return (
    <div className="viz br-viz">
      <p className="br-viz__title">
        La brecha cambiaria: cuánto más caro está el dólar “blue” que el oficial, 2019 – 2025 (en %).
      </p>

      <div className="viz__chart" ref={wrapRef}>
        <svg ref={svgRef} width="100%" height={size.h} />
      </div>

      <div className="br-viz__detail">
        <div className="br-viz__detail-num">
          <span className="br-viz__detail-year">{sel.year}</span>
          <span className="br-viz__detail-gap">brecha ≈ {point.gap}%</span>
        </div>
        <div>
          <span className="br-viz__detail-label">{sel.label}</span>
          <p className="br-viz__detail-note">{sel.note}</p>
        </div>
      </div>

      <p className="viz__caption">
        Tocá cada hito. Regla práctica: brecha grande = cepo apretado y
        desconfianza; brecha chica = mercado más normalizado. La brecha es el
        termómetro de cuánto confía la gente en el peso.
      </p>
    </div>
  )
}
