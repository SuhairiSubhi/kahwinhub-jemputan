import { useState } from 'react'
import type { RsvpProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: RsvpProps; template: string; icon?: string }

export function RsvpWidget({ props, template, icon }: Props) {
  const [attending, setAttending] = useState<'yes' | 'no' | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null

  if (submitted) {
    return (
      <div className="section-bg alt" id="section-rsvp" style={cs}>
        <div style={{ textAlign: 'center' }}>
          <span className="sect-label">Thank you</span>
          <h2>Your RSVP is in</h2>
          <Ornament template={template} />
          <p style={{ margin: 0, opacity: 0.75, fontSize: 13 }}>We can't wait to celebrate with you.</p>
        </div>
      </div>
    )
  }
  return (
    <div className="section-bg alt" id="section-rsvp" style={cs}>
      <div style={{ textAlign: 'center' }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        <h2>{props.title}</h2>
        <Ornament template={template} />
        <p style={{ margin: '0 0 6px', fontSize: 12, opacity: 0.7 }}>Please respond by {props.deadline}</p>
      </div>
      <form className="tpl-rsvp" onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
        <div className="row">
          <input placeholder="Full name" required />
          <input placeholder="Phone" />
        </div>
        <div className="seg">
          <button type="button" className={`seg-btn ${attending === 'yes' ? 'on' : ''}`} onClick={() => setAttending('yes')}><span>✓ Joyfully accepts</span></button>
          <button type="button" className={`seg-btn ${attending === 'no' ? 'on' : ''}`} onClick={() => setAttending('no')}><span>Regretfully declines</span></button>
        </div>
        {attending === 'yes' && props.collectPax && (
          <div className="row">
            <select><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option></select>
            {props.collectMeal && (<select><option>Standard</option><option>Vegetarian</option><option>Halal</option><option>Gluten-free</option></select>)}
          </div>
        )}
        <textarea placeholder="A note for the couple (optional)" rows={2} />
        <button type="submit" className="submit"><span>Send RSVP</span></button>
      </form>
    </div>
  )
}
