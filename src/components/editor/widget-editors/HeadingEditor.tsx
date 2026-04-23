import type { Widget, HeadingProps } from '@/types'
import { Section } from '@/components/ui/Section'
import { ImageUpload } from '@/components/ui/ImageUpload'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function HeadingEditor({ widget, update }: Props) {
  const props = widget.props as HeadingProps
  return (
    <>
      <Section title="Content">
        <div className="field"><label>Eyebrow label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
        <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update('title', e.target.value)} /></div>
        <div className="field"><label>Body</label><textarea className="textarea" value={props.body} onChange={(e) => update('body', e.target.value)} /></div>
      </Section>
      <Section title="Background">
        <div className="toggle-field">
          <div><div className="tf-label">Use image background</div><div className="tf-desc">Photo behind this section</div></div>
          <div className={`toggle ${props.useImageBg ? 'on' : ''}`} onClick={() => update('useImageBg', !props.useImageBg)} />
        </div>
        {props.useImageBg && <ImageUpload value={props.backgroundImage} onChange={(v) => update('backgroundImage', v)} label="Section image" aspect="4/3" />}
      </Section>
      <Section title="Alignment">
        <div className="field">
          <label>Text align</label>
          <div className="device-switcher" style={{ background: 'var(--bg-subtle)' }}>
            {['left', 'center', 'right'].map((a) => (
              <button key={a} className={props.align === a ? 'active' : ''} onClick={() => update('align', a)}>
                {a[0].toUpperCase() + a.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
