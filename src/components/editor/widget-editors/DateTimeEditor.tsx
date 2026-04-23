import type { Widget, DateTimeProps } from '@/types'
import { Section } from '@/components/ui/Section'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function DateTimeEditor({ widget, update }: Props) {
  const props = widget.props as DateTimeProps
  return (
    <Section title="Content">
      <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
      <div className="field"><label>Date</label><input className="input" value={props.date} onChange={(e) => update('date', e.target.value)} /></div>
      <div className="field"><label>Time</label><input className="input" value={props.time} onChange={(e) => update('time', e.target.value)} /></div>
      <div className="field"><label>Note</label><textarea className="textarea" value={props.note} onChange={(e) => update('note', e.target.value)} /></div>
    </Section>
  )
}
