import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import './viz.css'
import './BalanzaPagosComposicion.css'

// Tema 2 · Balanza de pagos
// Cómo se compone la cuenta corriente de Argentina en un año concreto (2024),
// en miles de millones de dólares. Cada componente suma o resta dólares; el
// total es el saldo de la cuenta corriente. Sirve para ver, con números reales,
// que el superávit comercial puede quedar casi neutralizado por los intereses
// de la deuda y las utilidades que giran las empresas.
//
// Cifras anuales aproximadas a partir del Balance de Pagos del INDEC (2024).
// Redondeadas con fines didácticos.

interface Componente {
  id: string
  label: string
  short?: string // etiqueta corta para el eje
  value: number // miles de millones de US$ (+ entran, − salen)
  note: string
}

const COMPONENTES: Componente[] = [
  {
    id: 'bienes',
    label: 'Bienes',
    value: 19,
    note: 'La balanza comercial: vendimos al mundo unos US$ 19 mil millones más de lo que le compramos. En 2024 fue el motor que aportó dólares (rebote de exportaciones + caída de importaciones por la recesión).',
  },
  {
    id: 'servicios',
    label: 'Servicios',
    value: -3,
    note: 'Turismo, fletes, regalías. Los argentinos que viajan y gastan afuera, más los fletes que pagamos, dejan un déficit: salen más dólares de los que entran.',
  },
  {
    id: 'rentas',
    label: 'Rentas (intereses y utilidades)',
    short: 'Rentas',
    value: -14,
    note: 'Intereses de la deuda externa y utilidades que las empresas extranjeras giran a sus casas matrices. Es la cuenta que más dólares se lleva: el costo de financiarnos y de la inversión de años anteriores.',
  },
  {
    id: 'transferencias',
    label: 'Transferencias',
    value: 1,
    note: 'Remesas, donaciones y ayudas. Para Argentina es chico y suele aportar un saldo levemente positivo.',
  },
]

const TOTAL = COMPONENTES.reduce((acc, c) => acc + c.value, 0)

export function BalanzaPagosComposicion() {
  const [selected, setSelected] = useState<string>('rentas')
  const svgRef = useRef<SVGSVGElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState({ w: 720, h: 260 })

  useEffect(() => {
    if (!wrapRef.current) return
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const { width } = e.contentRect
        const h = Math.max(220, Math.min(Math.round(width * 0.42), window.innerHeight * 0.4, 360))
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

    const rows: Componente[] = [
      ...COMPONENTES,
      { id: 'total', label: 'Saldo cuenta corriente', value: TOTAL, note: '' },
    ]

    const margin = { top: 14, right: 56, bottom: 24, left: 168 }
    const width = size.w - margin.left - margin.right
    const height = size.h - margin.top - margin.bottom

    const g = svg
      .attr('viewBox', `0 0 ${size.w} ${size.h}`)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const maxAbs = d3.max(rows, (d) => Math.abs(d.value)) ?? 1
    const x = d3.scaleLinear().domain([-maxAbs, maxAbs]).nice().range([0, width])
    const y = d3
      .scaleBand<string>()
      .domain(rows.map((d) => d.id))
      .range([0, height])
      .padding(0.32)

    // líneas de cuadrícula verticales
    g.append('g')
      .attr('class', 'viz-grid')
      .selectAll('line')
      .data(x.ticks(5))
      .enter()
      .append('line')
      .attr('x1', (d) => x(d))
      .attr('x2', (d) => x(d))
      .attr('y1', 0)
      .attr('y2', height)

    // eje x
    g.append('g')
      .attr('class', 'viz-axis')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(5).tickFormat((d) => `${d}`).tickSize(0))
      .call((a) => a.select('.domain').remove())

    // línea del cero
    g.append('line')
      .attr('class', 'bpc-viz__zero')
      .attr('x1', x(0))
      .attr('x2', x(0))
      .attr('y1', 0)
      .attr('y2', height)

    // barras
    g.selectAll('rect.bpc-viz__bar')
      .data(rows)
      .enter()
      .append('rect')
      .attr('class', 'bpc-viz__bar')
      .attr('x', (d) => x(Math.min(0, d.value)))
      .attr('y', (d) => y(d.id)!)
      .attr('width', (d) => Math.abs(x(d.value) - x(0)))
      .attr('height', y.bandwidth())
      .attr('rx', 2)
      .attr('data-kind', (d) => (d.id === 'total' ? 'total' : d.value >= 0 ? 'pos' : 'neg'))
      .attr('data-active', (d) => (d.id === selected ? 'true' : 'false'))
      .style('cursor', (d) => (d.id === 'total' ? 'default' : 'pointer'))
      .on('click', (_, d) => {
        if (d.id !== 'total') setSelected(d.id)
      })

    // etiquetas de categoría (a la izquierda)
    g.selectAll('text.bpc-viz__cat')
      .data(rows)
      .enter()
      .append('text')
      .attr('class', 'bpc-viz__cat')
      .attr('x', -12)
      .attr('y', (d) => y(d.id)! + y.bandwidth() / 2)
      .attr('dy', '0.32em')
      .attr('text-anchor', 'end')
      .attr('data-kind', (d) => (d.id === 'total' ? 'total' : 'comp'))
      .text((d) => d.short ?? d.label)
      .style('cursor', (d) => (d.id === 'total' ? 'default' : 'pointer'))
      .on('click', (_, d) => {
        if (d.id !== 'total') setSelected(d.id)
      })

    // valores al final de cada barra
    g.selectAll('text.bpc-viz__val')
      .data(rows)
      .enter()
      .append('text')
      .attr('class', 'bpc-viz__val')
      .attr('x', (d) => (d.value >= 0 ? x(d.value) + 8 : x(d.value) - 8))
      .attr('y', (d) => y(d.id)! + y.bandwidth() / 2)
      .attr('dy', '0.32em')
      .attr('text-anchor', (d) => (d.value >= 0 ? 'start' : 'end'))
      .attr('data-kind', (d) => (d.id === 'total' ? 'total' : d.value >= 0 ? 'pos' : 'neg'))
      .text((d) => `${d.value > 0 ? '+' : ''}${d.value}`)
  }, [size, selected])

  const sel = COMPONENTES.find((c) => c.id === selected)!

  return (
    <div className="viz bpc-viz">
      <p className="bpc-viz__title">
        Cómo se compone la cuenta corriente de Argentina en 2024 (miles de millones de US$).
        Las barras verdes suman dólares; las rojas los restan. La última barra es el saldo final.
      </p>

      <div className="viz__chart" ref={wrapRef}>
        <svg ref={svgRef} width="100%" height={size.h} />
      </div>

      <div className="bpc-viz__detail">
        <div className="bpc-viz__detail-num">
          <span className="bpc-viz__detail-label">{sel.label}</span>
          <span className={`bpc-viz__detail-val ${sel.value >= 0 ? 'is-pos' : 'is-neg'}`}>
            {sel.value > 0 ? '+' : ''}
            {sel.value} mil millones US$
          </span>
        </div>
        <p className="bpc-viz__detail-note">{sel.note}</p>
      </div>

      <p className="viz__caption">
        Tocá cada componente para ver qué representa. El detalle argentino: aunque
        vendamos bienes con superávit, los intereses de la deuda y las utilidades
        giradas se llevan casi todos esos dólares. Por eso el país vive “justo” de
        dólares aun en años de buen comercio.
      </p>
    </div>
  )
}
