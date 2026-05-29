import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import './Whiteboard.css'

interface Props {
  open: boolean
  onClose: () => void
}

type Tool = 'pen' | 'eraser' | 'text'

const COLORS = ['#1a2e2b', '#1f4e4a', '#a33b2a', '#c89f3c', '#2563eb'] as const
const SIZES = [2, 4, 8, 14] as const

const fontSizeFor = (size: number) => Math.round(size * 4 + 12)

export function Whiteboard({ open, onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const drawingRef = useRef(false)
  const lastRef = useRef<{ x: number; y: number } | null>(null)
  const snapshotsRef = useRef<ImageData[]>([])
  const redoStackRef = useRef<ImageData[]>([])
  const textInputRef = useRef<HTMLTextAreaElement | null>(null)

  const [tool, setTool] = useState<Tool>('pen')
  const [color, setColor] = useState<string>(COLORS[0])
  const [size, setSize] = useState<number>(SIZES[1])
  const [textInput, setTextInput] = useState<{ x: number; y: number; value: string } | null>(null)
  const [, forceUpdate] = useState(0)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (textInput) {
          setTextInput(null)
          return
        }
        e.stopPropagation()
        e.preventDefault()
        onClose()
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        if (textInput) return
        e.preventDefault()
        undo()
      } else if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) {
        if (textInput) return
        e.preventDefault()
        redo()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open, onClose, textInput])

  useEffect(() => {
    if (!textInput) return
    const t = window.setTimeout(() => {
      const ta = textInputRef.current
      if (!ta) return
      ta.focus()
      ta.select?.()
    }, 0)
    return () => window.clearTimeout(t)
  }, [textInput?.x, textInput?.y])

  useEffect(() => {
    if (!open) return
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const prev = canvas.width && canvas.height
        ? ctx.getImageData(0, 0, canvas.width, canvas.height)
        : null
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.floor(rect.width * dpr)
      canvas.height = Math.floor(rect.height * dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      if (prev) {
        ctx.putImageData(prev, 0, 0)
      }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [open])

  const pushSnapshot = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height)
    snapshotsRef.current.push(snap)
    if (snapshotsRef.current.length > 30) snapshotsRef.current.shift()
    redoStackRef.current = []
    forceUpdate((n) => n + 1)
  }

  const restoreSnapshot = (snap: ImageData) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.putImageData(snap, 0, 0)
    ctx.restore()
  }

  const undo = () => {
    const snaps = snapshotsRef.current
    if (snaps.length === 0) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const current = ctx.getImageData(0, 0, canvas.width, canvas.height)
    redoStackRef.current.push(current)
    const prev = snaps.pop()!
    restoreSnapshot(prev)
    forceUpdate((n) => n + 1)
  }

  const redo = () => {
    const stack = redoStackRef.current
    if (stack.length === 0) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const current = ctx.getImageData(0, 0, canvas.width, canvas.height)
    snapshotsRef.current.push(current)
    const next = stack.pop()!
    restoreSnapshot(next)
    forceUpdate((n) => n + 1)
  }

  const clearAll = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    pushSnapshot()
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.restore()
  }

  const pointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    if (tool === 'text') {
      const p = pointerPos(e)
      // flushSync para que el textarea se monte dentro del mismo "user gesture"
      // y .focus() pueda abrir el teclado en iOS/Safari
      flushSync(() => {
        setTextInput({ x: p.x, y: p.y, value: '' })
      })
      textInputRef.current?.focus()
      return
    }

    canvas.setPointerCapture(e.pointerId)
    pushSnapshot()
    drawingRef.current = true
    const p = pointerPos(e)
    lastRef.current = p
    drawSegment(p, p)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastRef.current) return
    const p = pointerPos(e)
    drawSegment(lastRef.current, p)
    lastRef.current = p
  }

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId)
    }
    drawingRef.current = false
    lastRef.current = null
  }

  const drawSegment = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.lineWidth = tool === 'eraser' ? Math.max(size * 3, 18) : size
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.strokeStyle = 'rgba(0,0,0,1)'
    } else {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = color
    }
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.stroke()
  }

  const commitText = () => {
    if (!textInput) return
    const value = textInputRef.current?.value ?? textInput.value
    if (!value.trim()) {
      setTextInput(null)
      return
    }
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    pushSnapshot()
    ctx.save()
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = color
    const fs = fontSizeFor(size)
    ctx.font = `${fs}px "Inter", system-ui, -apple-system, "Segoe UI", sans-serif`
    ctx.textBaseline = 'top'
    ctx.textAlign = 'left'
    const lines = value.split('\n')
    lines.forEach((line, i) => {
      ctx.fillText(line, textInput.x, textInput.y + i * fs * 1.15)
    })
    ctx.restore()
    setTextInput(null)
  }

  if (!open) return null

  const fs = fontSizeFor(size)

  return (
    <div className="wb" role="dialog" aria-modal="true" aria-label="Pizarra">
      <div className="wb__toolbar" role="toolbar" aria-label="Herramientas de pizarra">
        <div className="wb__group">
          <button
            type="button"
            className="wb__tool"
            data-active={tool === 'pen'}
            onClick={() => setTool('pen')}
            aria-label="Lápiz"
            title="Lápiz"
          >
            ✎
          </button>
          <button
            type="button"
            className="wb__tool"
            data-active={tool === 'eraser'}
            onClick={() => setTool('eraser')}
            aria-label="Goma"
            title="Goma"
          >
            ⌫
          </button>
          <button
            type="button"
            className="wb__tool wb__tool--label"
            data-active={tool === 'text'}
            onClick={() => setTool('text')}
            aria-label="Texto"
            title="Texto — clic donde quieras escribir"
          >
            <span className="wb__tool-letter">T</span>
            <span className="wb__tool-text">Texto</span>
          </button>
        </div>

        <div className="wb__group" aria-label="Color">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className="wb__color"
              data-active={(tool === 'pen' || tool === 'text') && color === c}
              style={{ background: c }}
              onClick={() => {
                setColor(c)
                if (tool === 'eraser') setTool('pen')
              }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>

        <div className="wb__group" aria-label="Grosor">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              className="wb__size"
              data-active={size === s}
              onClick={() => setSize(s)}
              aria-label={`Grosor ${s}`}
              title={tool === 'text' ? `Texto ${fontSizeFor(s)}px` : `Grosor ${s}`}
            >
              <span className="wb__size-dot" style={{ width: s + 4, height: s + 4 }} />
            </button>
          ))}
        </div>

        <div className="wb__group">
          <button
            type="button"
            className="wb__btn"
            onClick={undo}
            disabled={snapshotsRef.current.length === 0}
            title="Deshacer (⌘Z)"
          >
            ↶
          </button>
          <button
            type="button"
            className="wb__btn"
            onClick={redo}
            disabled={redoStackRef.current.length === 0}
            title="Rehacer (⌘⇧Z)"
          >
            ↷
          </button>
          <button
            type="button"
            className="wb__btn wb__btn--danger"
            onClick={clearAll}
            title="Borrar todo"
          >
            Limpiar
          </button>
        </div>

        <div className="wb__spacer" />

        {tool === 'text' && (
          <span className="wb__pill" title="Hacé clic en el lienzo para escribir">
            T Clic para escribir
          </span>
        )}

        <button
          type="button"
          className="wb__close"
          onClick={onClose}
          aria-label="Cerrar pizarra"
          title="Cerrar (Esc)"
        >
          ✕ Cerrar
        </button>
      </div>

      <div className="wb__canvas-wrap" ref={wrapRef}>
        <canvas
          ref={canvasRef}
          className="wb__canvas"
          data-tool={tool}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />

        {textInput && (
          <textarea
            ref={textInputRef}
            className="wb__text-input"
            autoFocus
            value={textInput.value}
            onChange={(e) => setTextInput({ ...textInput, value: e.target.value })}
            onBlur={commitText}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                commitText()
              } else if (e.key === 'Escape') {
                e.preventDefault()
                e.stopPropagation()
                setTextInput(null)
              }
            }}
            style={{
              left: textInput.x,
              top: textInput.y,
              color,
              font: `${fs}px "Inter", system-ui, -apple-system, "Segoe UI", sans-serif`,
              lineHeight: 1.15,
            }}
            placeholder="Escribí…"
          />
        )}
      </div>
    </div>
  )
}
