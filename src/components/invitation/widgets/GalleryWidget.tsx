import type { GalleryProps } from '@/types'
import { Ornament } from '../Ornament'
import * as Icons from '@/components/ui/icons'

interface Props { props: GalleryProps; template: string; icon?: string }

const cellColors = [
  'linear-gradient(135deg,#d8cfc0,#b5a68e)', 'linear-gradient(135deg,#c5b8a4,#a89782)',
  'linear-gradient(135deg,#e6dccc,#c9bca6)', 'linear-gradient(135deg,#b8a892,#8e7d66)',
  'linear-gradient(135deg,#d2c6b2,#ae9f87)', 'linear-gradient(135deg,#c0b19c,#9c8a74)',
]

export function GalleryWidget({ props, template, icon }: Props) {
  const photos = props.photos || []
  const cs = props.textColor ? { color: props.textColor } : undefined
  const Icon = icon ? (Icons as Record<string, React.ComponentType<{ size?: number; stroke?: number }>>)[icon] : null
  return (
    <div className="section-bg" id="section-gallery" style={cs}>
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
      <div className="tpl-gallery">
        {photos.map((p, i) => (
          <div key={i} className="g-cell" style={{ background: p ? `url(${p}) center/cover` : cellColors[i % cellColors.length] }} />
        ))}
      </div>
    </div>
  )
}
