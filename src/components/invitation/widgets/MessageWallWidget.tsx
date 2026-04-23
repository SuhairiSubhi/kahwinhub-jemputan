import { useState } from 'react'
import type { MessageWallProps, GuestMessage } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: MessageWallProps; template: string; icon?: string }

export function MessageWallWidget({ props, template, icon }: Props) {
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<GuestMessage[]>(props.messages || [])
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    setMsgs([{ name: 'You', text: input }, ...msgs])
    setInput('')
  }

  return (
    <div className="section-bg" id="section-messagewall" style={cs}>
      <div style={{ textAlign: 'center' }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        <h2>{props.title}</h2>
        <Ornament template={template} />
      </div>
      <form onSubmit={submit} className="tpl-rsvp" style={{ marginTop: 18 }}>
        <input placeholder="Your name" style={{ marginBottom: 8 }} />
        <textarea placeholder="Leave a warm message for the couple..." rows={3} value={input} onChange={(e) => setInput(e.target.value)} />
        <button type="submit" className="submit"><span>Send wishes</span></button>
      </form>
      <div className="tpl-msgwall">
        {msgs.map((m, i) => (
          <div key={i} className="tpl-msgwall-item">
            <div className="m-name">{m.name}</div>
            <div className="m-text">{m.text}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
