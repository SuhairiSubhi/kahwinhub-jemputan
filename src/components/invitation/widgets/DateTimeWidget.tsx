import type { DateTimeProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: DateTimeProps; template: string; icon?: string }

export function DateTimeWidget({ props, template, icon }: Props) {
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null
  return (
    <div className="section-bg" id="section-datetime" style={cs}>
      <div style={{ textAlign: (props.align || 'center') as React.CSSProperties['textAlign'] }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        <h2>{props.date}</h2>
        <Ornament template={template} />
        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 6 }}>{props.time}</div>
        {props.note && <p style={{ margin: '14px 0 0', fontSize: 13, opacity: 0.7, lineHeight: 1.5 }}>{props.note}</p>}
      </div>
    </div>
  )
}
