import { createFileRoute } from '@tanstack/react-router'
import { useEditorStore } from '@/store'
import { InvitationRenderer } from '@/components/invitation/InvitationRenderer'

export const Route = createFileRoute('/i/$slug')({
  component: InvitationPage,
})

function InvitationPage() {
  const { slug } = Route.useParams()
  const { widgets, templateId, settings } = useEditorStore()

  if (slug !== settings.slug) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'var(--font-ui)', color: 'var(--text-secondary)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>💌</div>
          <h2 style={{ margin: '0 0 8px' }}>Invitation not found</h2>
          <p style={{ margin: 0, opacity: 0.7 }}>The link may have changed or expired.</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', minHeight: '100vh' }}>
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
  )
}
