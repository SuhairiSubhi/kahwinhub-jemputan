import { TEMPLATES } from '@/data/templates'
import { TemplateThumbnail } from './TemplateThumbnail'
import { X } from '@/components/ui/icons'

interface Props {
  current: string
  onPick: (id: string) => void
  onClose: () => void
}

export function TemplateModal({ current, onPick, onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Choose a template</h2>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
              Pick an aesthetic — you can switch anytime from the Theme panel.
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}><X size={16} /></button>
        </div>
        <div className="modal-body">
          <div className="template-grid">
            {TEMPLATES.map((t) => (
              <div key={t.id} className={`template-card ${current === t.id ? 'active' : ''}`} onClick={() => onPick(t.id)}>
                <div className={`template-preview tpl-${t.id}`} style={{ padding: 0 }}>
                  <TemplateThumbnail id={t.id} />
                </div>
                <div className="template-meta">
                  <h4>{t.name}</h4>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
