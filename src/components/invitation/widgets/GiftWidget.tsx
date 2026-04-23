import { useState } from 'react'
import type { GiftProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: GiftProps; template: string; icon?: string }

export function GiftWidget({ props, template, icon }: Props) {
  const [copied, setCopied] = useState<number | null>(null)
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null

  const copy = (txt: string, idx: number) => {
    navigator.clipboard?.writeText(txt)
    setCopied(idx)
    setTimeout(() => setCopied(null), 1400)
  }

  return (
    <div className="section-bg" id="section-gift" style={cs}>
      <div style={{ textAlign: 'center' }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        <h2>{props.title}</h2>
        <Ornament template={template} />
        {props.note && <p style={{ margin: '0 0 6px', fontSize: 13, opacity: 0.8, lineHeight: 1.5 }}>{props.note}</p>}
      </div>
      <div className="tpl-gift">
        {(props.accounts || []).map((a, i) => (
          <div key={i} className="tpl-gift-card">
            <div className="tpl-gift-icon" />
            <div className="tpl-gift-info" style={{ flex: 1 }}>
              <div className="g-bank">{a.bank}</div>
              <div className="g-num">{a.number}</div>
              <div className="g-name">{a.name}</div>
            </div>
            <button className="submit" style={{ width: 'auto', margin: 0, padding: '8px 12px' }} onClick={() => copy(a.number, i)}>
              <span>{copied === i ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
