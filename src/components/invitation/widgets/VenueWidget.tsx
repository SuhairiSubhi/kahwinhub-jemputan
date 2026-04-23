import type { VenueProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: VenueProps; template: string; icon?: string }

export function VenueWidget({ props, template, icon }: Props) {
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null
  return (
    <div className="section-bg alt" id="section-venue" style={cs}>
      <div style={{ textAlign: (props.align || 'center') as React.CSSProperties['textAlign'] }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        <h2>{props.name}</h2>
        <Ornament template={template} />
        <p style={{ margin: '0 0 6px', fontSize: 14, opacity: 0.9, lineHeight: 1.5 }}>{props.address}</p>
        {props.note && <p style={{ margin: '14px 0 0', fontSize: 12, opacity: 0.65, lineHeight: 1.5 }}>{props.note}</p>}
      </div>
    </div>
  )
}
