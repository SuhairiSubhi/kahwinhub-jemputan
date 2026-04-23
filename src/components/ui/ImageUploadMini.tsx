import { useRef } from 'react'
import { Plus } from './icons'

interface Props {
  value: string | null
  onChange: (v: string | null) => void
}

export function ImageUploadMini({ value, onChange }: Props) {
  const ref = useRef<HTMLInputElement>(null)
  return (
    <div
      style={{
        aspectRatio: 1,
        background: value ? `url(${value}) center/cover` : 'repeating-linear-gradient(45deg,#E5E0D7 0 6px,#DED8CD 6px 12px)',
        border: '1px solid var(--border)', borderRadius: 4, cursor: 'pointer',
        display: 'grid', placeItems: 'center', color: 'var(--text-tertiary)',
      }}
      onClick={() => ref.current?.click()}
    >
      {!value && <Plus size={14} />}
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
  )
}
