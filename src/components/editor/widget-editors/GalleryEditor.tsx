import type { Widget, GalleryProps } from '@/types'
import { Section } from '@/components/ui/Section'
import { ImageUploadMini } from '@/components/ui/ImageUploadMini'
import { Plus } from '@/components/ui/icons'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function GalleryEditor({ widget, update }: Props) {
  const props = widget.props as GalleryProps
  const photos = props.photos || []
  return (
    <>
      <Section title="Heading">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
        <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update('title', e.target.value)} /></div>
      </Section>
      <Section title={`Photos · ${photos.filter(Boolean).length}/${photos.length}`}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {photos.map((p, i) => (
            <ImageUploadMini key={i} value={p} onChange={(v) => update('photos', photos.map((x, j) => j === i ? v : x))} />
          ))}
        </div>
        <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'center' }} onClick={() => update('photos', [...photos, null])}>
          <Plus size={12} /> Add photo slot
        </button>
      </Section>
    </>
  )
}
