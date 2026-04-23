import type { Widget, VenueProps } from '@/types'
import { Section } from '@/components/ui/Section'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function VenueEditor({ widget, update }: Props) {
  const props = widget.props as VenueProps
  return (
    <Section title="Content">
      <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
      <div className="field"><label>Venue name</label><input className="input" value={props.name} onChange={(e) => update('name', e.target.value)} /></div>
      <div className="field"><label>Address</label><textarea className="textarea" value={props.address} onChange={(e) => update('address', e.target.value)} /></div>
      <div className="field"><label>Note</label><textarea className="textarea" value={props.note} onChange={(e) => update('note', e.target.value)} /></div>
    </Section>
  )
}
