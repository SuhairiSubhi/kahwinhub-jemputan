import type { Widget, HeroProps } from '@/types'
import { Section } from '@/components/ui/Section'
import { ImageUpload } from '@/components/ui/ImageUpload'
import { AlignGrid } from '@/components/ui/AlignGrid'
import { ColorField } from '@/components/ui/ColorField'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

function parseHeight(h: string): { value: number; unit: 'vh' | '%' } {
  if (h.endsWith('%')) return { value: parseInt(h) || 100, unit: '%' }
  return { value: parseInt(h) || 100, unit: 'vh' }
}

export function HeroEditor({ widget, update }: Props) {
  const props = widget.props as HeroProps
  const { value: hVal, unit: hUnit } = parseHeight(props.height ?? '100vh')
  return (
    <>
      <Section title="Content">
        <div className="field"><label>Pre-text</label><input className="input" value={props.preText} onChange={(e) => update('preText', e.target.value)} /></div>
        <div className="field-row">
          <div className="field"><label>First name</label><input className="input" value={props.brideName} onChange={(e) => update('brideName', e.target.value)} /></div>
          <div className="field"><label>Second name</label><input className="input" value={props.groomName} onChange={(e) => update('groomName', e.target.value)} /></div>
        </div>
        <div className="field"><label>Date line</label><input className="input" value={props.date} onChange={(e) => update('date', e.target.value)} /></div>
      </Section>
      <Section title="Background">
        <ImageUpload value={props.welcomeImage} onChange={(v) => update('welcomeImage', v)} label="Welcome photo (circular portrait above names)" aspect="1/1" />
        <ImageUpload value={props.backgroundImage} onChange={(v) => update('backgroundImage', v)} label="Landing background image (cover)" aspect="9/16" />
        <div className="field">
          <label>Overlay <span style={{ color: 'var(--text-tertiary)' }}>{Math.round((props.overlay || 0) * 100)}%</span></label>
          <input className="slider" type="range" min={0} max={1} step={0.05} value={props.overlay || 0} onChange={(e) => update('overlay', parseFloat(e.target.value))} />
        </div>
      </Section>
      <Section title="Layout">
        <AlignGrid value={props.align} onChange={(v) => update('align', v)} />
        <div className="field">
          <label>Height</label>
          <div className="field-row" style={{ gap: 6 }}>
            <input
              className="input"
              type="number"
              min={10}
              max={hUnit === 'vh' ? 300 : 500}
              value={hVal}
              onChange={(e) => update('height', `${e.target.value}${hUnit}`)}
              style={{ flex: 1 }}
            />
            <select
              className="input"
              value={hUnit}
              onChange={(e) => update('height', `${hVal}${e.target.value}`)}
              style={{ width: 60 }}
            >
              <option value="vh">vh</option>
              <option value="%">%</option>
            </select>
          </div>
        </div>
      </Section>
      <Section title="Style" defaultOpen={false}>
        <ColorField label="Text color (override)" value={props.textColor} onChange={(v) => update('textColor', v)} />
      </Section>
    </>
  )
}
