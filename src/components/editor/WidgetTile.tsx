import type { WidgetCatalogEntry, WidgetType } from '@/types'
import * as Icons from '@/components/ui/icons'

interface Props {
  def: WidgetCatalogEntry
  locked: boolean
  onAdd: (type: WidgetType) => void
}

export function WidgetTile({ def, locked, onAdd }: Props) {
  const LIcon = (Icons as Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>>)[def.icon] || Icons.Layout
  return (
    <div
      className={`widget-tile ${locked ? 'locked' : ''}`}
      draggable={!locked}
      onDragStart={(e) => {
        if (locked) { e.preventDefault(); return }
        e.dataTransfer.setData('text/widget-type', def.id)
        e.dataTransfer.effectAllowed = 'copy'
      }}
      onClick={() => !locked && onAdd(def.id)}
      title={locked ? 'Pro widget — upgrade to use' : 'Drag or click to add'}
    >
      {def.tier === 'pro' && <span className="pro-tag">PRO</span>}
      <div className="wicon"><LIcon size={22} strokeWidth={1.75} /></div>
      <div className="wlabel">{def.label}</div>
    </div>
  )
}
