import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEditorStore } from '@/store'
import { useFitScale } from '@/hooks/useFitScale'
import { InvitationRenderer } from '@/components/invitation/InvitationRenderer'
import { Eye, Phone, Tablet, Desktop, ChevLeft, Globe } from '@/components/ui/icons'

export const Route = createFileRoute('/preview')({
  component: PreviewPage,
})

const DIMS = {
  mobile: { w: 390, h: 844, frameW: 410, frameH: 864 },
  tablet: { w: 768, h: 1024, frameW: 768, frameH: 1024 },
  desktop: { w: 1200, h: 800, frameW: 1200, frameH: 800 },
}

function PreviewPage() {
  const navigate = useNavigate()
  const { widgets, templateId, device, setDevice } = useEditorStore()
  const d = DIMS[device]
  const scale = useFitScale(d.frameW, d.frameH, 100, 60)

  return (
    <div className="preview-stage">
      <div className="mode-bar">
        <button className="active"><Eye size={13} /> Preview</button>
        <div className="device-switcher" style={{ background: 'var(--bg-subtle)' }}>
          <button className={device === 'mobile' ? 'active' : ''} onClick={() => setDevice('mobile')}><Phone size={12} /></button>
          <button className={device === 'tablet' ? 'active' : ''} onClick={() => setDevice('tablet')}><Tablet size={12} /></button>
          <button className={device === 'desktop' ? 'active' : ''} onClick={() => setDevice('desktop')}><Desktop size={12} /></button>
        </div>
        <div className="divider-v" />
        <button onClick={() => navigate({ to: '/editor' })}><ChevLeft size={13} /> Back to editor</button>
        <button onClick={() => navigate({ to: '/published' })} style={{ background: 'var(--accent)', color: 'white' }}>
          <Globe size={13} /> Publish
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 20, width: '100%', minHeight: 0 }}>
        <div style={{ width: d.frameW * scale, height: d.frameH * scale, position: 'relative', flexShrink: 0 }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: d.frameW, height: d.frameH }}>
            {device === 'mobile' ? (
              <div className="phone-frame" style={{ boxShadow: 'var(--shadow-xl)' }}>
                <div className="phone-notch" />
                <div className="phone-screen">
                  <InvitationRenderer widgets={widgets} templateId={templateId} />
                </div>
              </div>
            ) : (
              <div style={{ width: d.w, height: d.h, background: 'white', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}>
                <InvitationRenderer widgets={widgets} templateId={templateId} style={{ height: '100%' }} />
              </div>
            )}
          </div>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 14 }}>
          This is how guests will see your invitation · Scroll inside the frame
        </div>
      </div>
    </div>
  )
}
