import type { Widget, CountdownProps } from '@/types'
import { Section } from '@/components/ui/Section'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function CountdownEditor({ widget, update }: Props) {
  const props = widget.props as CountdownProps
  return (
    <Section title="Countdown">
      <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
      <div className="field">
        <label>Target date & time</label>
        <input className="input" type="datetime-local" value={props.targetDate} onChange={(e) => update('targetDate', e.target.value)} />
      </div>
    </Section>
  )
}
