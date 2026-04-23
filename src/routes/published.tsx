import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEditorStore } from '@/store'
import { useFitScale } from '@/hooks/useFitScale'
import { InvitationRenderer } from '@/components/invitation/InvitationRenderer'
import { Lock, Share, ChevLeft } from '@/components/ui/icons'

export const Route = createFileRoute('/published')({
  component: PublishedPage,
})

function PublishedPage() {
  const navigate = useNavigate()
  const { widgets, templateId, settings } = useEditorStore()
  const frameW = 410, frameH = 864
  const scale = useFitScale(frameW, frameH, 80, 40)
  const slug = settings.slug

  return (
    <div className="published-stage">
      <div className="published-topbar">
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FEBC2E' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }} />
        </div>
        <div className="published-url">
          <span className="lock"><Lock size={11} /></span>
          <span>jemputan.me/i/{slug || 'your-wedding'}</span>
        </div>
        <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
          <Share size={12} /> Share
        </button>
        <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }} onClick={() => navigate({ to: '/editor' })}>
          <ChevLeft size={12} /> Back to editor
        </button>
      </div>

      <div className="published-body" style={{ alignItems: 'center', padding: '20px 16px' }}>
        <div style={{ width: frameW * scale, height: frameH * scale, position: 'relative', flexShrink: 0 }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: frameW, height: frameH }}>
            <div className="phone-frame">
              <div className="phone-notch" />
              <div className="phone-screen">
                <InvitationRenderer widgets={widgets} templateId={templateId} />
                {!settings.removeBranding && (
                  <div style={{
                    padding: '16px', textAlign: 'center', fontFamily: 'var(--font-ui)',
                    fontSize: 10, color: 'rgba(127,127,127,0.6)', letterSpacing: '0.08em',
                    textTransform: 'uppercase', background: 'rgba(0,0,0,0.02)',
                  }}>
                    Made with ✦ jemputan.me
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
