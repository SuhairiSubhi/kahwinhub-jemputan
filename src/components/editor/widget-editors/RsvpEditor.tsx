import type { Widget, RsvpProps } from '@/types'
import { Section } from '@/components/ui/Section'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function RsvpEditor({ widget, update }: Props) {
  const props = widget.props as RsvpProps
  return (
    <>
      <Section title="Content">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
        <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update('title', e.target.value)} /></div>
        <div className="field"><label>RSVP deadline</label><input className="input" value={props.deadline} onChange={(e) => update('deadline', e.target.value)} /></div>
      </Section>
      <Section title="Fields">
        <div className="toggle-field"><div className="tf-label">Collect party size</div><div className={`toggle ${props.collectPax ? 'on' : ''}`} onClick={() => update('collectPax', !props.collectPax)} /></div>
        <div className="toggle-field"><div className="tf-label">Meal preference</div><div className={`toggle ${props.collectMeal ? 'on' : ''}`} onClick={() => update('collectMeal', !props.collectMeal)} /></div>
      </Section>
    </>
  )
}
