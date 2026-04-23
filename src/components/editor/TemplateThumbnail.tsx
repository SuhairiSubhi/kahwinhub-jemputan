import { Palette, Crown } from '@/components/ui/icons'

interface Props { id: string }

export function TemplateThumbnail({ id }: Props) {
  if (id === 'ivory') {
    return (
      <div style={{
        width: '100%', height: '100%',
        background: 'linear-gradient(180deg, rgba(40,32,24,0.3), rgba(20,14,8,0.7)), linear-gradient(135deg, #c9b597, #8a7258)',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '18px 14px', color: 'white', fontFamily: 'var(--font-serif-a)',
      }}>
        <div style={{ fontSize: 8, letterSpacing: '0.25em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 8, fontFamily: 'var(--font-ui)' }}>The wedding of</div>
        <div style={{ fontSize: 22, lineHeight: 1 }}>Amelia</div>
        <div style={{ fontFamily: 'var(--font-script)', fontSize: 20, margin: '2px 0' }}>&</div>
        <div style={{ fontSize: 22, lineHeight: 1 }}>Oliver</div>
      </div>
    )
  }
  if (id === 'botanical') {
    return (
      <div style={{
        width: '100%', height: '100%',
        background: 'linear-gradient(180deg, #c9cfb4, #e8e3d6)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        color: '#3C4A3F', fontFamily: 'var(--font-serif-b)', textAlign: 'center',
      }}>
        <div style={{ fontSize: 8, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#6B8269', marginBottom: 14, fontFamily: 'var(--font-ui)' }}>Together</div>
        <div style={{ fontSize: 28, lineHeight: 1 }}>Amelia</div>
        <div style={{ fontFamily: 'var(--font-script)', fontSize: 22, color: '#6B8269' }}>&</div>
        <div style={{ fontSize: 28, lineHeight: 1 }}>Oliver</div>
      </div>
    )
  }
  if (id === 'custom') {
    return (
      <div style={{
        width: '100%', height: '100%',
        background: 'linear-gradient(135deg, #F4EFE8, #E8DFD5)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        color: '#2B2520', fontFamily: 'var(--font-serif-a)', textAlign: 'center', gap: 6,
      }}>
        <Palette size={28} color="#A0825B" />
        <div style={{ fontSize: 12, fontWeight: 500 }}>Your colors</div>
        <span className="pro-lock-badge"><Crown size={9} /> Pro</span>
      </div>
    )
  }
  return (
    <div style={{
      width: '100%', height: '100%', background: '#0F0F0F',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      padding: '16px 14px', color: 'white', fontFamily: 'var(--font-editorial)',
    }}>
      <div style={{ fontSize: 8, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C9A876', fontFamily: 'var(--font-ui)' }}>Wedding 2026</div>
      <div>
        <div style={{ fontSize: 28, lineHeight: 0.9, letterSpacing: '-0.02em' }}>Amelia</div>
        <div style={{ fontSize: 28, lineHeight: 0.9, letterSpacing: '-0.02em' }}><em style={{ color: '#C9A876', fontWeight: 300 }}>&</em> Oliver</div>
      </div>
    </div>
  )
}
