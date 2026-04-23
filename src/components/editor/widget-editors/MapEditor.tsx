import type { Widget, MapProps } from '@/types'
import { Section } from '@/components/ui/Section'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function MapEditor({ widget, update }: Props) {
  const props = widget.props as MapProps
  return (
    <Section title="Content">
      <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
      <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update('title', e.target.value)} /></div>
      <div className="field"><label>Address</label><textarea className="textarea" value={props.address} onChange={(e) => update('address', e.target.value)} /></div>
    </Section>
  )
}
