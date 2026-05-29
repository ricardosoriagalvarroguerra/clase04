import { useEffect, useMemo, useState } from 'react'
import { useSlideNav } from '@/hooks/useSlideNav'
import { NavControls } from '@/components/NavControls'
import { Whiteboard } from '@/components/Whiteboard'
import { HomeSlide } from '@/slides/HomeSlide'
import { MapSlide } from '@/slides/MapSlide'
import { GlosarioSlide } from '@/slides/GlosarioSlide'
import { ConceptoSlide } from '@/slides/ConceptoSlide'
import { ComercioSlide } from '@/slides/ComercioSlide'
import { BalanzaPagosSlide } from '@/slides/BalanzaPagosSlide'
import { BalanzaPagosEjemploSlide } from '@/slides/BalanzaPagosEjemploSlide'
import { BalanzaComercialSlide } from '@/slides/BalanzaComercialSlide'
import { ComposicionSlide } from '@/slides/ComposicionSlide'
import { TerminosIntercambioSlide } from '@/slides/TerminosIntercambioSlide'
import { MercadoDolarSlide } from '@/slides/MercadoDolarSlide'
import { TipoCambioSlide } from '@/slides/TipoCambioSlide'
import { RegimenesSlide } from '@/slides/RegimenesSlide'
import { BrechaSlide } from '@/slides/BrechaSlide'
import { BancoCentralSlide } from '@/slides/BancoCentralSlide'
import { DeudaExternaSlide } from '@/slides/DeudaExternaSlide'
import { FMISlide } from '@/slides/FMISlide'
import { ConfianzaSlide } from '@/slides/ConfianzaSlide'
import { CorridaSlide } from '@/slides/CorridaSlide'
import { RestriccionExternaSlide } from '@/slides/RestriccionExternaSlide'
import { ClosingSlide } from '@/slides/ClosingSlide'
import { PreguntaBolsaSlide } from '@/slides/PreguntaBolsaSlide'
import { BolsaFuturoSlide } from '@/slides/BolsaFuturoSlide'
import { BolsaInstrumentosSlide } from '@/slides/BolsaInstrumentosSlide'
import { BolsaEscenariosSlide } from '@/slides/BolsaEscenariosSlide'

interface SlideDef {
  id: string
  render: (isActive: boolean) => React.ReactNode
}

const slides: SlideDef[] = [
  { id: 'home', render: () => <HomeSlide /> },
  { id: 'map', render: (isActive) => <MapSlide isActive={isActive} /> },
  { id: 'glosario', render: () => <GlosarioSlide /> },
  { id: 'concepto', render: () => <ConceptoSlide /> },
  { id: 'comercio', render: () => <ComercioSlide /> },
  { id: 'balanza-pagos', render: (isActive) => <BalanzaPagosSlide isActive={isActive} /> },
  { id: 'balanza-pagos-ejemplo', render: (isActive) => <BalanzaPagosEjemploSlide isActive={isActive} /> },
  { id: 'balanza-comercial', render: (isActive) => <BalanzaComercialSlide isActive={isActive} /> },
  { id: 'composicion', render: (isActive) => <ComposicionSlide isActive={isActive} /> },
  { id: 'terminos-intercambio', render: () => <TerminosIntercambioSlide /> },
  { id: 'mercado-dolar', render: () => <MercadoDolarSlide /> },
  { id: 'tipo-cambio', render: (isActive) => <TipoCambioSlide isActive={isActive} /> },
  { id: 'regimenes', render: () => <RegimenesSlide /> },
  { id: 'brecha', render: (isActive) => <BrechaSlide isActive={isActive} /> },
  { id: 'banco-central', render: (isActive) => <BancoCentralSlide isActive={isActive} /> },
  { id: 'deuda-externa', render: () => <DeudaExternaSlide /> },
  { id: 'fmi', render: () => <FMISlide /> },
  { id: 'confianza', render: () => <ConfianzaSlide /> },
  { id: 'corrida', render: () => <CorridaSlide /> },
  { id: 'restriccion-externa', render: () => <RestriccionExternaSlide /> },
  { id: 'closing', render: () => <ClosingSlide /> },
  { id: 'pregunta-bolsa', render: () => <PreguntaBolsaSlide /> },
  { id: 'bolsa-futuro', render: () => <BolsaFuturoSlide /> },
  { id: 'bolsa-instrumentos', render: () => <BolsaInstrumentosSlide /> },
  { id: 'bolsa-escenarios', render: () => <BolsaEscenariosSlide /> },
]

export default function App() {
  const slideIds = useMemo(() => slides.map((s) => s.id), [])
  const { activeIndex, next, prev, goTo } = useSlideNav(slideIds)
  const [whiteboardOpen, setWhiteboardOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'b' || e.key === 'B') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null
        const tag = target?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return
        e.preventDefault()
        setWhiteboardOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <div className="deck">
        {slides.map((s, i) => (
          <section
            key={s.id}
            className="slide"
            data-slide-id={s.id}
            data-active={i === activeIndex}
          >
            <div className="slide__inner">{s.render(i === activeIndex)}</div>
          </section>
        ))}
      </div>
      <NavControls
        activeIndex={activeIndex}
        total={slides.length}
        onPrev={prev}
        onNext={next}
        onDot={goTo}
      />
      <button
        type="button"
        className="wb-toggle"
        onClick={() => setWhiteboardOpen(true)}
        aria-label="Abrir pizarra"
        title="Abrir pizarra (B)"
      >
        <span className="wb-toggle__icon" aria-hidden>✎</span>
        Pizarra
      </button>
      <Whiteboard open={whiteboardOpen} onClose={() => setWhiteboardOpen(false)} />
    </>
  )
}
