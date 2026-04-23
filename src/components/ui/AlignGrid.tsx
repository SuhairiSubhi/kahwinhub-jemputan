const CELLS = [
  'top-left', 'top-center', 'top-right',
  'center-left', 'center-center', 'center-right',
  'bottom-left', 'bottom-center', 'bottom-right',
]

interface Props {
  value?: string
  onChange: (v: string) => void
}

export function AlignGrid({ value = 'center-center', onChange }: Props) {
  return (
    <div className="field">
      <label>Text position</label>
      <div className="alignment-grid">
        {CELLS.map((c) => (
          <div key={c} className={`alignment-cell ${value === c ? 'active' : ''}`} onClick={() => onChange(c)} title={c}>
            <span className="dot" />
          </div>
        ))}
      </div>
    </div>
  )
}
