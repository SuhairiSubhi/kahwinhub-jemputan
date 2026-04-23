import type { Widget, ProgrammeProps, ProgrammeItem } from '@/types'
import { Section } from '@/components/ui/Section'
import { Trash, Plus } from '@/components/ui/icons'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function ProgrammeEditor({ widget, update }: Props) {
  const props = widget.props as ProgrammeProps
  const items = props.items || []
  return (
    <>
      <Section title="Heading">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
        <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update('title', e.target.value)} /></div>
      </Section>
      <Section title={`Items · ${items.length}`}>
        {items.map((it: ProgrammeItem, i: number) => (
          <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-secondary)' }}>Item {i + 1}</span>
              <button className="icon-btn" style={{ width: 22, height: 22 }} onClick={() => update('items', items.filter((_: ProgrammeItem, j: number) => j !== i))}><Trash size={12} /></button>
            </div>
            <input className="input" placeholder="Time" value={it.time} onChange={(e) => update('items', items.map((x: ProgrammeItem, j: number) => j === i ? { ...x, time: e.target.value } : x))} />
            <input className="input" placeholder="Title" value={it.title} onChange={(e) => update('items', items.map((x: ProgrammeItem, j: number) => j === i ? { ...x, title: e.target.value } : x))} />
            <input className="input" placeholder="Description" value={it.desc} onChange={(e) => update('items', items.map((x: ProgrammeItem, j: number) => j === i ? { ...x, desc: e.target.value } : x))} />
          </div>
        ))}
        <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'center' }} onClick={() => update('items', [...items, { time: '', title: 'New item', desc: '' }])}>
          <Plus size={12} /> Add item
        </button>
      </Section>
    </>
  )
}
