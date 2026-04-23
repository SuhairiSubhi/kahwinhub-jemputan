import { GOOGLE_FONTS } from '@/data/google-fonts'

interface Props {
  label: string
  category: 'serif' | 'script' | 'sans-serif'
  value: string | null
  onChange: (f: string | null) => void
  disabled?: boolean
}

export function FontPicker({ label, category, value, onChange, disabled }: Props) {
  const fonts = GOOGLE_FONTS.filter((f) => f.category === category)
  return (
    <div className="field">
      <label>{label}</label>
      <select
        className="select"
        disabled={disabled}
        value={value || ''}
        onChange={(e) => onChange(e.target.value || null)}
        style={value ? { fontFamily: `'${value}', serif` } : undefined}
      >
        <option value="">Template default</option>
        {fonts.map((f) => (
          <option key={f.family} value={f.family} style={{ fontFamily: `'${f.family}', serif` }}>{f.family}</option>
        ))}
      </select>
    </div>
  )
}
