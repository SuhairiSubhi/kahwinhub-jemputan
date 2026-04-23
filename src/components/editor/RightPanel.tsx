import type { Widget, WidgetType } from '@/types'
import { WIDGET_CATALOG } from '@/data/widget-catalog'
import { Section } from '@/components/ui/Section'
import { ColorField } from '@/components/ui/ColorField'
import { Settings, Copy, Trash } from '@/components/ui/icons'
import * as Icons from '@/components/ui/icons'

import { HeroEditor } from './widget-editors/HeroEditor'
import { HeadingEditor } from './widget-editors/HeadingEditor'
import { DateTimeEditor } from './widget-editors/DateTimeEditor'
import { VenueEditor } from './widget-editors/VenueEditor'
import { ProgrammeEditor } from './widget-editors/ProgrammeEditor'
import { MapEditor } from './widget-editors/MapEditor'
import { MessageWallEditor } from './widget-editors/MessageWallEditor'
import { CountdownEditor } from './widget-editors/CountdownEditor'
import { GalleryEditor } from './widget-editors/GalleryEditor'
import { MusicEditor } from './widget-editors/MusicEditor'
import { RsvpEditor } from './widget-editors/RsvpEditor'
import { GiftEditor } from './widget-editors/GiftEditor'
import { MenuEditor } from './widget-editors/MenuEditor'

type EditorProps = { widget: Widget; update: (key: string, val: unknown) => void }
const EDITORS: Record<WidgetType, React.ComponentType<EditorProps>> = {
  hero: HeroEditor, heading: HeadingEditor, datetime: DateTimeEditor, venue: VenueEditor,
  programme: ProgrammeEditor, map: MapEditor, messagewall: MessageWallEditor,
  countdown: CountdownEditor, gallery: GalleryEditor, music: MusicEditor,
  rsvp: RsvpEditor, gift: GiftEditor, menu: MenuEditor,
}

interface Props {
  widget: Widget | null
  onChange: (updated: Widget) => void
  onDelete: () => void
  onDuplicate: () => void
}

export function RightPanel({ widget, onChange, onDelete, onDuplicate }: Props) {
  if (!widget) {
    return (
      <aside className="right-panel">
        <div className="right-panel-header">
          <div className="r-title"><Settings size={15} /> Properties</div>
        </div>
        <div style={{ padding: '60px 22px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--bg-subtle)', margin: '0 auto 14px', display: 'grid', placeItems: 'center' }}>
            <Icons.Layout size={22} />
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4, fontWeight: 500 }}>Select a widget</div>
          <div style={{ fontSize: 12, lineHeight: 1.5 }}>Click any section on the canvas to edit its content, layout, and style.</div>
        </div>
      </aside>
    )
  }

  const def = WIDGET_CATALOG[widget.type]
  const LIcon = (Icons as Record<string, React.ComponentType<{ size?: number }>>)[def?.icon] || Icons.Layout
  const update = (key: string, val: unknown) => onChange({ ...widget, props: { ...widget.props, [key]: val } })
  const Editor = EDITORS[widget.type as WidgetType]

  return (
    <aside className="right-panel">
      <div className="right-panel-header">
        <div className="r-title">
          <LIcon size={15} /> {def.label}
          {def.tier === 'pro' && <span className="r-badge" style={{ background: 'var(--pro-subtle)', color: 'var(--pro-text)' }}>PRO</span>}
        </div>
        <div style={{ display: 'flex', gap: 2 }}>
          <button className="icon-btn" onClick={onDuplicate} title="Duplicate"><Copy size={14} /></button>
          {!def.isStructural && (
            <button className="icon-btn" onClick={onDelete} title="Delete"><Trash size={14} /></button>
          )}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {Editor && <Editor widget={widget} update={update} />}
        {widget.type !== 'hero' && widget.type !== 'music' && widget.type !== 'menu' && (
          <Section title="Style" defaultOpen={false}>
            <ColorField
              label="Text color (override)"
              value={(widget.props as { textColor?: string | null }).textColor ?? null}
              onChange={(v) => update('textColor', v)}
            />
          </Section>
        )}
      </div>
    </aside>
  )
}
