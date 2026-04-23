import type { MapProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: MapProps; template: string; icon?: string }

export function MapWidget({ props, template, icon }: Props) {
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null
  return (
    <div className="section-bg alt" id="section-map" style={cs}>
      <div style={{ textAlign: 'center' }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        <h2>{props.title}</h2>
        <Ornament template={template} />
        <p style={{ margin: '0 0 8px', fontSize: 13, opacity: 0.8 }}>{props.address}</p>
      </div>
      <div className="tpl-map"><div className="pin" /></div>
    </div>
  )
}
