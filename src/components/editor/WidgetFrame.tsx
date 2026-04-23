import type { Widget } from '@/types'
import { WIDGET_CATALOG } from '@/data/widget-catalog'
import { WidgetRenderer } from '@/components/invitation/WidgetRenderer'
import * as Icons from '@/components/ui/icons'
import { Drag } from '@/components/ui/icons'

interface Props {
  widget: Widget
  allWidgets: Widget[]
  index: number
  selected: boolean
  onSelect: () => void
  onDragStart: (e: React.DragEvent) => void
  onDragEnd: () => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent) => void
  templateId: string
}

export function WidgetFrame({ widget, allWidgets, index: _index, selected, onSelect, onDragStart, onDragEnd, onDragOver, onDrop, templateId }: Props) {
  const def = WIDGET_CATALOG[widget.type]
  const LIcon = (Icons as Record<string, React.ComponentType<{ size?: number }>>)[def?.icon] || Icons.Layout

  return (
    <div
      className={`widget-wrap editable ${selected ? 'selected' : ''}`}
      onClick={(e) => { e.stopPropagation(); onSelect() }}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {selected && (
        <div className="widget-toolbar">
          <span
            className="label"
            draggable
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            style={{ cursor: 'grab' }}
          >
            <Drag size={12} /> {def?.label}
          </span>
        </div>
      )}
      <WidgetRenderer widget={widget} template={templateId} allWidgets={allWidgets} />
    </div>
  )
}
