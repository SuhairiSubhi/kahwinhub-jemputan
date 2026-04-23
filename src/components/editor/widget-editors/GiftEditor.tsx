import type { Widget, GiftProps, GiftAccount } from '@/types'
import { Section } from '@/components/ui/Section'
import { Trash, Plus } from '@/components/ui/icons'

interface Props { widget: Widget; update: (key: string, val: unknown) => void }

export function GiftEditor({ widget, update }: Props) {
  const props = widget.props as GiftProps
  const accs = props.accounts || []
  return (
    <>
      <Section title="Content">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update('label', e.target.value)} /></div>
        <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update('title', e.target.value)} /></div>
        <div className="field"><label>Note</label><textarea className="textarea" value={props.note} onChange={(e) => update('note', e.target.value)} /></div>
      </Section>
      <Section title={`Accounts · ${accs.length}`}>
        {accs.map((a: GiftAccount, i: number) => (
          <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <input className="input" placeholder="Bank" value={a.bank} onChange={(e) => update('accounts', accs.map((x: GiftAccount, j: number) => j === i ? { ...x, bank: e.target.value } : x))} />
            <input className="input" placeholder="Account no." value={a.number} onChange={(e) => update('accounts', accs.map((x: GiftAccount, j: number) => j === i ? { ...x, number: e.target.value } : x))} />
            <input className="input" placeholder="Account name" value={a.name} onChange={(e) => update('accounts', accs.map((x: GiftAccount, j: number) => j === i ? { ...x, name: e.target.value } : x))} />
            <button className="btn btn-ghost btn-sm" onClick={() => update('accounts', accs.filter((_: GiftAccount, j: number) => j !== i))} style={{ alignSelf: 'flex-start' }}>
              <Trash size={12} /> Remove
            </button>
          </div>
        ))}
        <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'center' }} onClick={() => update('accounts', [...accs, { bank: '', number: '', name: '' }])}>
          <Plus size={12} /> Add account
        </button>
      </Section>
    </>
  )
}
