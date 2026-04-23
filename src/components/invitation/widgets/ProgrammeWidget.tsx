import type { ProgrammeProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: ProgrammeProps; template: string; icon?: string }

export function ProgrammeWidget({ props, template, icon }: Props) {
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null
  return (
    <div className="section-bg" id="section-programme" style={cs}>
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
      <div className="tpl-program">
        {(props.items || []).map((it, i) => (
          <div key={i} className="tpl-program-item">
            <div className="tpl-program-time">{it.time}</div>
            <div style={{ flex: 1 }}>
              <div className="tpl-program-title">{it.title}</div>
              {it.desc && <span className="tpl-program-desc">{it.desc}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
