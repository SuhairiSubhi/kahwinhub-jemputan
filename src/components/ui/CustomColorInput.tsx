interface Props {
  label: string
  value: string
  onChange: (v: string) => void
}

export function CustomColorInput({ label, value, onChange }: Props) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="color-row">
        <div className="color-chip" style={{ background: value }}>
          <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
        </div>
        <input
          className="input"
          style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 12 }}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  )
}
