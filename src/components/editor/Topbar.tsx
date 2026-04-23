import { useNavigate } from '@tanstack/react-router'
import { TEMPLATES } from '@/data/templates'
import { Palette, ChevDown, Phone, Tablet, Desktop, Undo, Redo, Eye, Globe, Minus, Plus } from '@/components/ui/icons'

interface Props {
  slug: string
  templateId: string
  device: 'mobile' | 'tablet' | 'desktop'
  setDevice: (d: 'mobile' | 'tablet' | 'desktop') => void
  zoom: number
  setZoom: (z: number) => void
  onChangeTemplate: () => void
}

export function Topbar({ slug, templateId, device, setDevice, zoom, setZoom, onChangeTemplate }: Props) {
  const navigate = useNavigate()
  const tplName = TEMPLATES.find((t) => t.id === templateId)?.name

  return (
    <div className="topbar">
      <div className="topbar-section">
        <div className="brand">
          <div className="brand-mark">j</div>
          <div className="brand-name">jemputan</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onChangeTemplate}>
          <Palette size={13} /> {tplName} <ChevDown size={12} />
        </button>
        <div className="divider-v" />
        <div className="project-chip">
          <span>Draft</span>
          <span className="sep">/</span>
          <strong>{slug}</strong>
        </div>
        <span className="save-status"><span className="dot" /> Saved</span>
      </div>

      <div className="topbar-section center">
        <div className="device-switcher">
          <button className={device === 'mobile' ? 'active' : ''} onClick={() => setDevice('mobile')}><Phone size={13} /> Mobile</button>
          <button className={device === 'tablet' ? 'active' : ''} onClick={() => setDevice('tablet')}><Tablet size={13} /></button>
          <button className={device === 'desktop' ? 'active' : ''} onClick={() => setDevice('desktop')}><Desktop size={13} /></button>
        </div>
        <div className="zoom-control">
          <button onClick={() => setZoom(Math.max(0.3, zoom - 0.1))}><Minus size={12} /></button>
          <div className="val">{Math.round(zoom * 100)}%</div>
          <button onClick={() => setZoom(Math.min(1.2, zoom + 0.1))}><Plus size={12} /></button>
        </div>
      </div>

      <div className="topbar-section right">
        <button className="icon-btn"><Undo size={15} /></button>
        <button className="icon-btn"><Redo size={15} /></button>
        <div className="divider-v" />
        <button className="btn btn-secondary" onClick={() => navigate({ to: '/preview' })}><Eye size={13} /> Preview</button>
        <button className="btn btn-accent" onClick={() => navigate({ to: '/published' })}><Globe size={13} /> Publish</button>
      </div>
    </div>
  )
}
