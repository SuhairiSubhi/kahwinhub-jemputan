import type { Widget, MessageWallProps } from '@/types'
import { Section } from '@/components/ui/Section'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function MessageWallEditor({ widget, update }: Props) {
  const props = widget.props as MessageWallProps
  return (
    <Section title="Content">
      <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
      <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update('title', e.target.value)} /></div>
      <div style={{ fontSize: 11, color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
        Sample messages render in preview. Real guest entries are collected after publishing.
      </div>
    </Section>
  )
}
