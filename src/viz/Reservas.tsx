import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import './viz.css'
import './Reservas.css'

// Tema 6 · El Banco Central y el mundo
// Reservas internacionales brutas del BCRA a fin de cada año, en miles de
// millones de dólares. Son la "caja de dólares" del país: con ellas se paga
// deuda, se importa energía y se interviene en el mercado de cambios.
// Cifras aproximadas a partir del BCRA. Redondeadas con fines didácticos.

interface Bar { year: number; res: number; note: string }

const DATA: Bar[] = [
  { year: 2015, res: 25, note: 'Reservas bajas tras años de cepo: se llega al cambio de gobierno casi sin dólares disponibles.' },
  { year: 2016, res: 39, note: 'Suben al volver el país a los mercados de deuda: parte de las reservas es dinero prestado, no ganado.' },
  { year: 2017, res: 55, note: 'Pico de endeudamiento externo. Las reservas crecen, pero también la deuda que habrá que devolver.' },
  { year: 2018, res: 66, note: 'Llega el préstamo récord del FMI (US$ 57 mil millones). Aun así, la corrida cambiaria ya había empezado.' },
  { year: 2019, res: 45, note: 'La fuga de capitales se come las reservas. Se reinstala el cepo para frenar la sangría.' },
  { year: 2020, res: 39, note: 'Pandemia: caen las exportaciones y el turismo. Las reservas se sostienen a fuerza de controles.' },
  { year: 2021, res: 39, note: 'Un alivio transitorio con la asignación de DEGs del FMI, pero las reservas netas siguen muy débiles.' },
  { year: 2022, res: 45, note: 'El “dólar soja” fuerza liquidación de exportaciones. Sube el bruto, pero la sequía ya se asoma.' },
  { year: 2023, res: 23, note: 'La sequía y la crisis dejan las reservas netas en terreno negativo: el país debía más dólares de los que tenía.' },
  { year: 2024, res: 30, note: 'Recompra de reservas con superávit comercial y ajuste. Empieza una recuperación lenta.' },
  { year: 2025, res: 41, note: 'Reservas brutas en el mayor nivel en años (+39%). Las netas vuelven a ser positivas.' },
]

export function Reservas() {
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

    const margin = { top: 18, right: 14, bottom: 34, left: 40 }
    const width = size.w - margin.left - margin.right
    const height = size.h - margin.top - margin.bottom

    const g = svg.attr('viewBox', `0 0 ${size.w} ${size.h}`).append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const x = d3.scaleBand<number>().domain(DATA.map((d) => d.year)).range([0, width]).padding(0.28)
    const y = d3.scaleLinear().domain([0, 70]).range([height, 0]).nice()

    g.append('g').attr('class', 'viz-grid').selectAll('line')
      .data(y.ticks(4)).enter().append('line')
      .attr('x1', 0).attr('x2', width).attr('y1', (d) => y(d)).attr('y2', (d) => y(d))

    g.append('g').attr('class', 'viz-axis')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).tickValues(DATA.map((d) => d.year).filter((_, i) => i % 2 === 0)).tickFormat((d) => String(d)).tickSize(0))
      .call((a) => a.select('.domain').remove())

    g.append('g').attr('class', 'viz-axis')
      .call(d3.axisLeft(y).ticks(4).tickFormat((d) => `${d}`).tickSize(0))
      .call((a) => a.select('.domain').remove())

    g.selectAll('rect.rv-viz__bar').data(DATA).enter().append('rect')
      .attr('class', 'rv-viz__bar')
      .attr('x', (d) => x(d.year)!)
      .attr('width', x.bandwidth())
      .attr('y', (d) => y(d.res))
      .attr('height', (d) => height - y(d.res))
      .attr('data-active', (d) => (d.year === selected ? 'true' : 'false'))
      .style('cursor', 'pointer')
      .on('click', (_, d) => setSelected(d.year))

    g.selectAll('text.rv-viz__val').data(DATA).enter().append('text')
      .attr('class', 'rv-viz__val')
      .attr('x', (d) => x(d.year)! + x.bandwidth() / 2)
      .attr('y', (d) => y(d.res) - 5)
      .attr('text-anchor', 'middle')
      .attr('data-active', (d) => (d.year === selected ? 'true' : 'false'))
      .text((d) => d.res)
  }, [size, selected])

  const sel = DATA.find((d) => d.year === selected)!

  return (
    <div className="viz rv-viz">
      <p className="rv-viz__title">
        Reservas internacionales brutas del BCRA a fin de año, 2015 – 2025 (miles de millones de US$). La caja de dólares del país.
      </p>

      <div className="viz__chart" ref={wrapRef}>
        <svg ref={svgRef} width="100%" height={size.h} />
      </div>

      <div className="rv-viz__detail">
        <span className="rv-viz__detail-year">{sel.year}</span>
        <div>
          <span className="rv-viz__detail-val">≈ US$ {sel.res} mil millones</span>
          <p className="rv-viz__detail-note">{sel.note}</p>
        </div>
      </div>

      <p className="viz__caption">
        Tocá cada barra. Cuidado con un detalle clave: que las reservas
        <strong> brutas</strong> suban no siempre es buena noticia —a veces son
        dólares prestados. Las reservas <strong>netas</strong> (lo que de verdad
        es del país) suelen ser mucho más bajas.
      </p>
    </div>
  )
}
