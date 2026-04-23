import type { HeadingProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: HeadingProps; template: string; icon?: string }

export function HeadingWidget({ props, template, icon }: Props) {
  const imgBg = props.useImageBg && props.backgroundImage
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null
  return (
    <div
      className={`section-bg ${imgBg ? 'with-image' : ''}`}
      id="section-heading"
      style={{ ...(imgBg ? { backgroundImage: `url(${props.backgroundImage})` } : {}), ...cs }}
    >
      <div style={{ textAlign: (props.align || 'center') as React.CSSProperties['textAlign'] }}>
        {props.label && (
          <span className="sect-label">
            {Icon && <Icon size={13} stroke={1.5} />}
            {props.label}
          </span>
        )}
        {props.title && <h2>{props.title}</h2>}
        <Ornament template={template} />
        {props.body && <p style={{ margin: 0, lineHeight: 1.6, opacity: 0.85 }}>{props.body}</p>}
      </div>
    </div>
  )
}
