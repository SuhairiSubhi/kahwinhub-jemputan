import { useRef } from 'react'
import type { Widget, WidgetType } from '@/types'
import { useCanvasStore, useEditorStore } from '@/store'
import { WidgetFrame } from './WidgetFrame'
import { AddBetween } from './AddBetween'
import { Plus, Sparkle } from '@/components/ui/icons'

interface Props {
  widgets: Widget[]
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  templateId: string
  onDropWidget: (type: WidgetType, idx: number) => void
  onReorder: (from: number, to: number) => void
  onAddWidget: (type: WidgetType, idx: number) => void
  device: 'mobile' | 'tablet' | 'desktop'
  zoom: number
}

const DEVICE_DIMS = {
  mobile: { w: 390, h: 844, label: 'iPhone · 390 × 844' },
  tablet: { w: 768, h: 1024, label: 'iPad · 768 × 1024' },
  desktop: { w: 1280, h: 800, label: 'Desktop · 1280 × 800' },
}

export function Canvas({ widgets, selectedId, setSelectedId, templateId, onDropWidget, onReorder, onAddWidget, device, zoom }: Props) {
  const { dropIndex, draggingFrom, setDropIndex, setDraggingFrom, resetDrag } = useCanvasStore()
  const { settings } = useEditorStore()
  const pageBg = settings.customTheme?.backgroundImage
  const bgStyle = pageBg ? { backgroundImage: `url(${pageBg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined
  const scrollRef = useRef<HTMLDivElement>(null)
  const dim = DEVICE_DIMS[device]

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = draggingFrom !== null ? 'move' : 'copy'
    setDropIndex(idx)
  }

  const handleDrop = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    const type = e.dataTransfer.getData('text/widget-type') as WidgetType
    const fromIdx = e.dataTransfer.getData('text/from-index')
    if (type) onDropWidget(type, idx)
    else if (fromIdx !== '') onReorder(parseInt(fromIdx, 10), idx)
    resetDrag()
  }

  return (
    <div className="canvas-area">
      <div className="canvas-scroll" ref={scrollRef} onClick={(e) => { if (e.target === e.currentTarget) setSelectedId(null) }}>
        <div className="device-stage" style={{ transform: `scale(${zoom})` }}>
          <div className="device-label">{dim.label}</div>
          <div
            className={device === 'mobile' ? 'phone-frame' : ''}
            style={device !== 'mobile' ? { width: dim.w, height: dim.h, background: 'white', borderRadius: 8, boxShadow: 'var(--shadow-xl)', overflow: 'hidden' } : { width: dim.w, height: dim.h }}
          >
            {device === 'mobile' && <div className="phone-notch" />}
            <div className={device === 'mobile' ? 'phone-screen' : ''} style={device !== 'mobile' ? { height: '100%' } : undefined}>
              <div className={`invite-scroll tpl-${templateId}${pageBg ? ' has-page-bg' : ''}`} style={bgStyle}>
                {widgets.length === 0 && (
                  <div className="canvas-empty" onDragOver={(e) => handleDragOver(e, 0)} onDrop={(e) => handleDrop(e, 0)}>
                    <div className="ce-icon"><Plus size={22} /></div>
                    <h3>Drag widgets here</h3>
                    <p>Start building your invitation by dragging widgets from the left panel onto the canvas.</p>
                  </div>
                )}
                {widgets.map((w, i) => (
                  <div key={w.id}>
                    {dropIndex === i && <div className="drop-indicator" />}
                    <AddBetween onAdd={() => onAddWidget('heading', i)} />
                    <WidgetFrame
                      widget={w}
                      allWidgets={widgets}
                      index={i}
                      selected={selectedId === w.id}
                      onSelect={() => setSelectedId(w.id)}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/from-index', String(i))
                        e.dataTransfer.effectAllowed = 'move'
                        setDraggingFrom(i)
                      }}
                      onDragEnd={resetDrag}
                      onDragOver={(e) => handleDragOver(e, i + 1)}
                      onDrop={(e) => handleDrop(e, i + 1)}
                      templateId={templateId}
                    />
                  </div>
                ))}
                {dropIndex === widgets.length && <div className="drop-indicator" />}
                {widgets.length > 0 && (
                  <div
                    onDragOver={(e) => handleDragOver(e, widgets.length)}
                    onDrop={(e) => handleDrop(e, widgets.length)}
                    style={{ minHeight: 80, padding: 20, display: 'grid', placeItems: 'center' }}
                  >
                    <div style={{ fontSize: 11, color: 'rgba(127,127,127,0.5)', textAlign: 'center', fontFamily: 'var(--font-ui)' }}>
                      Drop widgets here
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="canvas-hint">
        <Sparkle size={12} /> Drag widgets from the left · Click to edit
      </div>
    </div>
  )
}
