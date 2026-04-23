interface Props {
  label: string
  value: string | null
  onChange: (v: string | null) => void
  allowNone?: boolean
  defaultColor?: string
}

export function ColorField({ label, value, onChange, allowNone = true, defaultColor = '#888888' }: Props) {
  const display = value || defaultColor
  return (
    <div className="field">
      <label>{label}</label>
      <div className="color-row">
        <div className={`color-chip ${!value && allowNone ? 'none' : ''}`} style={value ? { background: display } : undefined}>
          <input type="color" value={display} onChange={(e) => onChange(e.target.value)} />
        </div>
        <input
          className="input"
          style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: 12 }}
          value={value || ''}
          placeholder={allowNone ? 'Template default' : display}
          onChange={(e) => onChange(e.target.value || (allowNone ? null : defaultColor))}
        />
        {allowNone && value && <button className="color-reset" onClick={() => onChange(null)}>Reset</button>}
      </div>
    </div>
  )
}
