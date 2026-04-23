interface OrnamentProps {
  template: string
}

export function Ornament({ template }: OrnamentProps) {
  if (template === 'botanical') return <span className="ornament" />
  if (template === 'ivory' || template === 'custom') return <div className="ornament"><span>✦</span></div>
  return null
}
