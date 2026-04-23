import { useState } from 'react'
import { ChevDown } from './icons'

interface Props {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

export function Section({ title, children, defaultOpen = true }: Props) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`prop-section ${open ? '' : 'collapsed'}`}>
      <div className="prop-section-head" onClick={() => setOpen(!open)}>
        <h4>{title}</h4>
        <span className="chev"><ChevDown size={14} /></span>
      </div>
      <div className="prop-section-body">{children}</div>
    </div>
  )
}
