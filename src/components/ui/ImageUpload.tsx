import { useRef } from 'react'
import { Upload } from './icons'

interface Props {
  value: string | null
  onChange: (v: string | null) => void
  label?: string
  aspect?: string
}

export function ImageUpload({ value, onChange, label = 'Background image', aspect }: Props) {
  const ref = useRef<HTMLInputElement>(null)
  return (
    <div className="field">
      <label>{label}</label>
      <div
        className={`upload-zone ${value ? 'has-image' : ''}`}
        style={{ backgroundImage: value ? `url(${value})` : undefined, aspectRatio: aspect }}
        onClick={() => ref.current?.click()}
      >
        {!value && (
          <>
            <Upload size={18} color="var(--text-tertiary)" />
            <div className="upload-hint"><strong>Click to upload</strong> or drag an image</div>
            <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>JPG, PNG · max 5MB</div>
          </>
        )}
        {value && <button className="replace-btn" onClick={(e) => { e.stopPropagation(); ref.current?.click() }}>Replace</button>}
        <input
          ref={ref}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (!f) return
            const r = new FileReader()
            r.onload = () => onChange(r.result as string)
            r.readAsDataURL(f)
          }}
        />
      </div>
      {value && (
        <button className="btn btn-ghost btn-sm" onClick={() => onChange(null)} style={{ alignSelf: 'flex-start', padding: '2px 0', fontSize: 11 }}>
          Remove image
        </button>
      )}
    </div>
  )
}
