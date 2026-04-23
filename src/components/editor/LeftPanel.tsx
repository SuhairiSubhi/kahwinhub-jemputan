import { useState } from 'react'
import type { Widget, WidgetType, SettingsState } from '@/types'
import { WIDGET_CATALOG } from '@/data/widget-catalog'
import { TEMPLATES, CUSTOM_PALETTES } from '@/data/templates'
import { WidgetTile } from './WidgetTile'
import { CustomColorInput } from '@/components/ui/CustomColorInput'
import { FontPicker } from '@/components/ui/FontPicker'
import { ImageUpload } from '@/components/ui/ImageUpload'
import { Plus, Layers, Palette, Crown, Eye, Lock, Check, Trash } from '@/components/ui/icons'
import * as Icons from '@/components/ui/icons'

interface Props {
  tab: string
  setTab: (t: string) => void
  tier: 'basic' | 'pro'
  setTier: (t: 'basic' | 'pro') => void
  widgets: Widget[]
  selectedId: string | null
  setSelectedId: (id: string) => void
  onAddWidget: (type: WidgetType) => void
  onDeleteWidget: (id: string) => void
  templateId: string
  setTemplateId: (id: string) => void
  settings: SettingsState
  setSettings: (s: SettingsState) => void
}

export function LeftPanel({ tab, setTab, tier, setTier, widgets, selectedId, setSelectedId, onAddWidget, onDeleteWidget, templateId, setTemplateId, settings, setSettings }: Props) {
  const [search, setSearch] = useState('')

  const basicWidgets = Object.values(WIDGET_CATALOG).filter((w) => !w.isStructural && w.tier === 'basic').filter((w) => w.label.toLowerCase().includes(search.toLowerCase()))
  //const proWidgets = Object.values(WIDGET_CATALOG).filter((w) => !w.isStructural && w.tier === 'pro').filter((w) => w.label.toLowerCase().includes(search.toLowerCase()))

  return (
    <aside className="left-panel">
      <div className="panel-tabs">
        <button className={`panel-tab ${tab === 'widgets' ? 'active' : ''}`} onClick={() => setTab('widgets')}><Plus size={13} /> Widgets</button>
        <button className={`panel-tab ${tab === 'layers' ? 'active' : ''}`} onClick={() => setTab('layers')}><Layers size={13} /> Layers</button>
        <button className={`panel-tab ${tab === 'theme' ? 'active' : ''}`} onClick={() => setTab('theme')}><Palette size={13} /> Theme</button>
      </div>

      {tab === 'widgets' && (
        <>
          <div className="panel-search">
            <input className="panel-search-input" placeholder="Search widgets" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          {/* <div className="tier-toggle">
            <div className="tier-toggle-header"><div className="tier-toggle-title"><Crown size={13} /> Plan</div></div>
            <div className="tier-toggle-desc">Toggle between Basic and Pro tiers to see which widgets unlock with each plan.</div>
            <div className="tier-seg">
              <button className={tier === 'basic' ? 'active' : ''} onClick={() => setTier('basic')}>Basic</button>
              <button className={tier === 'pro' ? 'active' : ''} onClick={() => setTier('pro')}>Pro</button>
            </div>
          </div> */}
          <div className="panel-scroll">
            <div className="panel-section">
              <h3 className="panel-section-title">Basic widgets</h3>
              <div className="widget-grid">
                {basicWidgets.map((w) => <WidgetTile key={w.id} def={w} locked={false} onAdd={onAddWidget} />)}
              </div>
            </div>
            {/* <div className="panel-section">
              <h3 className="panel-section-title">Pro widgets <span className="pro-lock-badge"><Crown size={10} /> Pro</span></h3>
              <div className="widget-grid">
                {proWidgets.map((w) => <WidgetTile key={w.id} def={w} locked={tier === 'basic'} onAdd={onAddWidget} />)}
              </div>
            </div> */}
          </div>
        </>
      )}

      {tab === 'layers' && (
        <div className="panel-scroll" style={{ padding: '8px 0' }}>
          <div className="panel-section"><h3 className="panel-section-title">Sections · {widgets.length}</h3></div>
          {widgets.map((w) => {
            const def = WIDGET_CATALOG[w.type]
            const LIcon = (Icons as Record<string, React.ComponentType<{ size?: number }>>)[def?.icon] || Icons.Layout
            return (
              <div key={w.id} className={`layer-item ${selectedId === w.id ? 'selected' : ''}`} onClick={() => setSelectedId(w.id)}>
                <span className="l-icon"><LIcon size={13} /></span>
                <span className="l-name">{def?.label || w.type}</span>
                <span className="l-visible"><Eye size={13} /></span>
                <button
                  className="l-delete"
                  title="Delete widget"
                  onClick={(e) => { e.stopPropagation(); onDeleteWidget(w.id) }}
                >
                  <Trash size={13} />
                </button>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'theme' && (
        <div className="panel-scroll">
          <div className="panel-section">
            <h3 className="panel-section-title">Page background</h3>
            <ImageUpload
              value={settings.customTheme?.backgroundImage ?? null}
              onChange={(v) => setSettings({ ...settings, customTheme: { ...settings.customTheme, backgroundImage: v } })}
              label="Background image (stays fixed while content scrolls)"
              aspect="9/16"
            />
          </div>
          <div className="panel-section">
            <h3 className="panel-section-title">Template</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {TEMPLATES.map((t) => {
                const locked = t.tier === 'pro' && tier === 'basic'
                return (
                  <div
                    key={t.id}
                    onClick={() => !locked && setTemplateId(t.id)}
                    style={{
                      border: `1.5px solid ${templateId === t.id ? 'var(--accent)' : 'var(--border)'}`,
                      borderRadius: 8, padding: 10, display: 'flex', gap: 10, alignItems: 'center',
                      cursor: locked ? 'not-allowed' : 'pointer',
                      background: templateId === t.id ? 'var(--accent-subtle)' : 'white',
                      opacity: locked ? 0.5 : 1, position: 'relative',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 3 }}>
                      {t.colors.map((c, i) => (
                        <div key={i} style={{ width: 14, height: 30, background: c, borderRadius: 2, border: '1px solid rgba(0,0,0,0.06)' }} />
                      ))}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                        {t.name}{t.tier === 'pro' && <span className="pro-lock-badge"><Crown size={9} /> Pro</span>}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{t.desc}</div>
                    </div>
                    {templateId === t.id && <Check size={16} color="var(--accent)" />}
                    {locked && <Lock size={13} color="var(--text-tertiary)" />}
                  </div>
                )
              })}
            </div>
          </div>

          {templateId === 'custom' && tier === 'pro' && (
            <div className="panel-section">
              <h3 className="panel-section-title"><Palette size={12} /> Custom colors</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <CustomColorInput label="Page background" value={settings.customTheme?.bg || '#F4EFE8'} onChange={(v) => setSettings({ ...settings, customTheme: { ...settings.customTheme, bg: v } })} />
                <CustomColorInput label="Text / ink" value={settings.customTheme?.ink || '#2B2520'} onChange={(v) => setSettings({ ...settings, customTheme: { ...settings.customTheme, ink: v } })} />
                <CustomColorInput label="Accent" value={settings.customTheme?.accent || '#A0825B'} onChange={(v) => setSettings({ ...settings, customTheme: { ...settings.customTheme, accent: v } })} />
              </div>
              <div style={{ marginTop: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)', width: '100%', marginBottom: 2 }}>Quick palettes</span>
                {CUSTOM_PALETTES.map((p, i) => (
                  <button key={i} className="palette-chip" onClick={() => setSettings({ ...settings, customTheme: { ...settings.customTheme, ...p.colors } })} title={p.name}>
                    <span style={{ background: p.colors.bg }} />
                    <span style={{ background: p.colors.ink }} />
                    <span style={{ background: p.colors.accent }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="panel-section">
            <h3 className="panel-section-title">Custom fonts <span className="pro-lock-badge"><Crown size={10} /> Pro</span></h3>
            <FontPicker label="Display serif" category="serif" value={settings.customFonts?.serif ?? null} onChange={(f) => setSettings({ ...settings, customFonts: { ...settings.customFonts, serif: f } })} disabled={tier === 'basic'} />
            <FontPicker label="Script accent" category="script" value={settings.customFonts?.script ?? null} onChange={(f) => setSettings({ ...settings, customFonts: { ...settings.customFonts, script: f } })} disabled={tier === 'basic'} />
            <FontPicker label="UI / labels" category="sans-serif" value={settings.customFonts?.ui ?? null} onChange={(f) => setSettings({ ...settings, customFonts: { ...settings.customFonts, ui: f } })} disabled={tier === 'basic'} />
            {tier === 'basic' ? (
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 6 }}><Lock size={10} /> Upgrade to Pro to pick from 16 Google Fonts.</div>
            ) : (
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 6, padding: '4px 0', fontSize: 11 }} onClick={() => setSettings({ ...settings, customFonts: { serif: null, script: null, ui: null } })}>
                Reset all fonts to template defaults
              </button>
            )}
          </div>

          <div className="panel-section">
            <h3 className="panel-section-title">Branding <span className="pro-lock-badge"><Crown size={10} /> Pro</span></h3>
            <div className="toggle-field">
              <div><div className="tf-label">Remove jemputan branding</div><div className="tf-desc">Hide "Made with" footer</div></div>
              <div
                className={`toggle ${settings.removeBranding && tier === 'pro' ? 'on' : ''}`}
                onClick={() => tier === 'pro' && setSettings({ ...settings, removeBranding: !settings.removeBranding })}
                style={{ opacity: tier === 'basic' ? 0.5 : 1 }}
              />
            </div>
          </div>

          <div className="panel-section">
            <h3 className="panel-section-title">Page settings</h3>
            <div className="field">
              <label>Slug</label>
              <input className="input" value={settings.slug} onChange={(e) => setSettings({ ...settings, slug: e.target.value.replace(/[^a-z0-9-]/gi, '').toLowerCase() })} />
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
