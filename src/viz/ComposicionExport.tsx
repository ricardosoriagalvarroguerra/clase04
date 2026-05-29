import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import './viz.css'
import './ComposicionExport.css'

// Tema 3 · ¿Qué vende Argentina?
// Composición de las exportaciones argentinas por gran rubro, 2024, en miles
// de millones de dólares. Muestra de un vistazo de qué depende el país para
// conseguir los dólares: del campo y la agroindustria, sobre todo.
// Cifras aproximadas a partir del INDEC (grandes rubros). Fines didácticos.

interface Rubro { key: string; label: string; val: number; note: string }

const DATA: Rubro[] = [
  {
    key: 'moa',
    label: 'Agroindustria (MOA)',
    val: 30,
    note: 'Manufacturas de origen agropecuario: harina y aceite de soja, carnes, lácteos, biodiésel. Es el rubro #1: el campo, pero ya procesado.',
  },
  {
    key: 'pp',
    label: 'Productos primarios',
    val: 24,
    note: 'El campo “en crudo”: granos (soja, maíz, trigo), porotos, minerales y pesca. Muy sensibles al clima y al precio internacional.',
  },
  {
    key: 'moi',
    label: 'Industria (MOI)',
    val: 16,
    note: 'Manufacturas de origen industrial: autos y autopartes, productos químicos, metales. Lo más cercano a “valor agregado” industrial.',
  },
  {
    key: 'energia',
    label: 'Combustibles y energía',
    val: 10,
    note: 'Petróleo y gas, sobre todo de Vaca Muerta. El rubro que más crece: la apuesta para que dejen de faltar dólares.',
  },
]

export function ComposicionExport() {
  const [selected, setSelected] = useState<string>('moa')
  const svgRef = useRef<SVGSVGElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState({ w: 720, h: 220 })

  useEffect(() => {
    if (!wrapRef.current) return
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const { width } = e.contentRect
        const h = Math.max(180, Math.min(Math.round(width * 0.30), window.innerHeight * 0.30, 320))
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

    const margin = { top: 14, right: 60, bottom: 18, left: 150 }
    const width = size.w - margin.left - margin.right
    const height = size.h - margin.top - margin.bottom

    const g = svg.attr('viewBox', `0 0 ${size.w} ${size.h}`).append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const x = d3.scaleLinear().domain([0, 32]).range([0, width])
    const y = d3.scaleBand<string>().domain(DATA.map((d) => d.key)).range([0, height]).padding(0.32)

    g.append('g').attr('class', 'viz-axis')
      .call(d3.axisLeft(y).tickFormat((k) => DATA.find((d) => d.key === k)!.label).tickSize(0))
      .call((a) => a.select('.domain').remove())

    g.selectAll('rect.ce-viz__bar').data(DATA).enter().append('rect')
      .attr('class', 'ce-viz__bar')
      .attr('x', 0)
      .attr('y', (d) => y(d.key)!)
      .attr('height', y.bandwidth())
      .attr('width', (d) => x(d.val))
      .attr('data-active', (d) => (d.key === selected ? 'true' : 'false'))
      .style('cursor', 'pointer')
      .on('click', (_, d) => setSelected(d.key))

    g.selectAll('text.ce-viz__val').data(DATA).enter().append('text')
      .attr('class', 'ce-viz__val')
      .attr('x', (d) => x(d.val) + 8)
      .attr('y', (d) => y(d.key)! + y.bandwidth() / 2)
      .attr('dy', '0.35em')
      .attr('data-active', (d) => (d.key === selected ? 'true' : 'false'))
      .text((d) => `US$ ${d.val} mm`)
  }, [size, selected])

  const sel = DATA.find((d) => d.key === selected)!
  const total = DATA.reduce((s, d) => s + d.val, 0)
  const share = Math.round((sel.val / total) * 100)

  return (
    <div className="viz ce-viz">
      <p className="ce-viz__title">
        De qué vienen los dólares: exportaciones argentinas por gran rubro, 2024 (miles de millones de US$).
      </p>

      <div className="viz__chart" ref={wrapRef}>
        <svg ref={svgRef} width="100%" height={size.h} />
      </div>

      <div className="ce-viz__detail">
        <span className="ce-viz__detail-share">{share}%</span>
        <div>
          <span className="ce-viz__detail-label">{sel.label}</span>
          <p className="ce-viz__detail-note">{sel.note}</p>
        </div>
      </div>

      <p className="viz__caption">
        Tocá cada barra. Mirá el peso del campo: entre productos primarios y
        agroindustria explican más de la mitad de todo lo que el país vende
        afuera. Por eso una buena —o mala— cosecha mueve toda la economía.
      </p>
    </div>
  )
}
