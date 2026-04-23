// Editor panels — left (widget library + layers + settings) and right (properties)

const { useState: useState_P, useRef: useRef_P } = React;

function LeftPanel({
  tab, setTab,
  tier, setTier,
  widgets, selectedId, setSelectedId,
  onAddWidget,
  onDragStart, onDragEnd,
  templateId, setTemplateId,
  settings, setSettings,
}) {
  const [search, setSearch] = useState_P("");

  const basicWidgets = Object.values(WIDGET_CATALOG)
    .filter((w) => !w.isStructural && w.tier === "basic")
    .filter((w) => w.label.toLowerCase().includes(search.toLowerCase()));
  const proWidgets = Object.values(WIDGET_CATALOG)
    .filter((w) => !w.isStructural && w.tier === "pro")
    .filter((w) => w.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <aside className="left-panel">
      <div className="panel-tabs">
        <button className={`panel-tab ${tab === "widgets" ? "active" : ""}`} onClick={() => setTab("widgets")}>
          <Icons.Plus size={13} /> Widgets
        </button>
        <button className={`panel-tab ${tab === "layers" ? "active" : ""}`} onClick={() => setTab("layers")}>
          <Icons.Layers size={13} /> Layers
        </button>
        <button className={`panel-tab ${tab === "theme" ? "active" : ""}`} onClick={() => setTab("theme")}>
          <Icons.Palette size={13} /> Theme
        </button>
      </div>

      {tab === "widgets" && (
        <>
          <div className="panel-search">
            <input
              className="panel-search-input"
              placeholder="Search widgets"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="tier-toggle">
            <div className="tier-toggle-header">
              <div className="tier-toggle-title">
                <Icons.Crown size={13} /> Plan
              </div>
            </div>
            <div className="tier-toggle-desc">
              Toggle between Basic and Pro tiers to see which widgets unlock with each plan.
            </div>
            <div className="tier-seg">
              <button className={tier === "basic" ? "active" : ""} onClick={() => setTier("basic")}>Basic</button>
              <button className={tier === "pro" ? "active" : ""} onClick={() => setTier("pro")}>Pro</button>
            </div>
          </div>
          <div className="panel-scroll">
            <div className="panel-section">
              <h3 className="panel-section-title">Basic widgets</h3>
              <div className="widget-grid">
                {basicWidgets.map((w) => (
                  <WidgetTile
                    key={w.id}
                    def={w}
                    locked={false}
                    onAdd={onAddWidget}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                  />
                ))}
              </div>
            </div>
            <div className="panel-section">
              <h3 className="panel-section-title">
                Pro widgets
                <span className="pro-lock-badge"><Icons.Crown size={10} /> Pro</span>
              </h3>
              <div className="widget-grid">
                {proWidgets.map((w) => (
                  <WidgetTile
                    key={w.id}
                    def={w}
                    locked={tier === "basic"}
                    onAdd={onAddWidget}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === "layers" && (
        <div className="panel-scroll" style={{ padding: "8px 0" }}>
          <div className="panel-section">
            <h3 className="panel-section-title">Sections · {widgets.length}</h3>
          </div>
          {widgets.map((w) => {
            const def = WIDGET_CATALOG[w.type];
            const LIcon = Icons[def?.icon] || Icons.Layout;
            return (
              <div
                key={w.id}
                className={`layer-item ${selectedId === w.id ? "selected" : ""}`}
                onClick={() => setSelectedId(w.id)}
              >
                <span className="l-icon"><LIcon size={13} /></span>
                <span className="l-name">{def?.label || w.type}</span>
                <span className="l-visible"><Icons.Eye size={13} /></span>
              </div>
            );
          })}
        </div>
      )}

      {tab === "theme" && (
        <div className="panel-scroll">
          <div className="panel-section">
            <h3 className="panel-section-title">Template</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {TEMPLATES.map((t) => {
                const locked = t.tier === "pro" && tier === "basic";
                return (
                  <div
                    key={t.id}
                    onClick={() => !locked && setTemplateId(t.id)}
                    style={{
                      border: `1.5px solid ${templateId === t.id ? "var(--accent)" : "var(--border)"}`,
                      borderRadius: 8,
                      padding: 10,
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      cursor: locked ? "not-allowed" : "pointer",
                      background: templateId === t.id ? "var(--accent-subtle)" : "white",
                      opacity: locked ? 0.5 : 1,
                      position: "relative",
                    }}
                  >
                    <div style={{ display: "flex", gap: 3 }}>
                      {t.colors.map((c, i) => (
                        <div key={i} style={{ width: 14, height: 30, background: c, borderRadius: 2, border: "1px solid rgba(0,0,0,0.06)" }} />
                      ))}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                        {t.name}
                        {t.tier === "pro" && <span className="pro-lock-badge"><Icons.Crown size={9} /> Pro</span>}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>{t.desc}</div>
                    </div>
                    {templateId === t.id && <Icons.Check size={16} color="var(--accent)" />}
                    {locked && <Icons.Lock size={13} color="var(--text-tertiary)" />}
                  </div>
                );
              })}
            </div>
          </div>

          {templateId === "custom" && tier === "pro" && (
            <div className="panel-section">
              <h3 className="panel-section-title">
                <Icons.Palette size={12} /> Custom colors
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <CustomColorInput
                  label="Page background"
                  value={settings.customTheme?.bg || "#F4EFE8"}
                  onChange={(v) => setSettings({ ...settings, customTheme: { ...settings.customTheme, bg: v } })}
                />
                <CustomColorInput
                  label="Text / ink"
                  value={settings.customTheme?.ink || "#2B2520"}
                  onChange={(v) => setSettings({ ...settings, customTheme: { ...settings.customTheme, ink: v } })}
                />
                <CustomColorInput
                  label="Accent"
                  value={settings.customTheme?.accent || "#A0825B"}
                  onChange={(v) => setSettings({ ...settings, customTheme: { ...settings.customTheme, accent: v } })}
                />
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, color: "var(--text-secondary)", width: "100%", marginBottom: 2 }}>Quick palettes</span>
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
            <h3 className="panel-section-title">
              Custom fonts
              <span className="pro-lock-badge"><Icons.Crown size={10} /> Pro</span>
            </h3>
            <FontPicker
              label="Display serif"
              category="serif"
              value={settings.customFonts?.serif}
              onChange={(f) => setSettings({ ...settings, customFonts: { ...settings.customFonts, serif: f } })}
              disabled={tier === "basic"}
            />
            <FontPicker
              label="Script accent"
              category="script"
              value={settings.customFonts?.script}
              onChange={(f) => setSettings({ ...settings, customFonts: { ...settings.customFonts, script: f } })}
              disabled={tier === "basic"}
            />
            <FontPicker
              label="UI / labels"
              category="sans-serif"
              value={settings.customFonts?.ui}
              onChange={(f) => setSettings({ ...settings, customFonts: { ...settings.customFonts, ui: f } })}
              disabled={tier === "basic"}
            />
            {tier === "basic" ? (
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 6 }}>
                <Icons.Lock size={10} /> Upgrade to Pro to pick from 16 Google Fonts.
              </div>
            ) : (
              <button
                className="btn btn-ghost btn-sm"
                style={{ marginTop: 6, padding: "4px 0", fontSize: 11 }}
                onClick={() => setSettings({ ...settings, customFonts: { serif: null, script: null, ui: null } })}
              >
                Reset all fonts to template defaults
              </button>
            )}
          </div>

          <div className="panel-section">
            <h3 className="panel-section-title">
              Branding
              <span className="pro-lock-badge"><Icons.Crown size={10} /> Pro</span>
            </h3>
            <div className="toggle-field">
              <div>
                <div className="tf-label">Remove jemputan branding</div>
                <div className="tf-desc">Hide "Made with" footer</div>
              </div>
              <div
                className={`toggle ${settings.removeBranding && tier === "pro" ? "on" : ""}`}
                onClick={() => tier === "pro" && setSettings({ ...settings, removeBranding: !settings.removeBranding })}
                style={{ opacity: tier === "basic" ? 0.5 : 1 }}
              />
            </div>
          </div>

          <div className="panel-section">
            <h3 className="panel-section-title">Page settings</h3>
            <div className="field">
              <label>Slug</label>
              <input
                className="input"
                value={settings.slug}
                onChange={(e) => setSettings({ ...settings, slug: e.target.value.replace(/[^a-z0-9-]/gi, "").toLowerCase() })}
              />
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

function WidgetTile({ def, locked, onAdd, onDragStart, onDragEnd }) {
  const LIcon = Icons[def.icon] || Icons.Layout;
  return (
    <div
      className={`widget-tile ${locked ? "locked" : ""}`}
      draggable={!locked}
      onDragStart={(e) => {
        if (locked) return e.preventDefault();
        e.dataTransfer.setData("text/widget-type", def.id);
        e.dataTransfer.effectAllowed = "copy";
        onDragStart && onDragStart(def.id);
      }}
      onDragEnd={onDragEnd}
      onClick={() => !locked && onAdd && onAdd(def.id)}
      title={locked ? "Pro widget — upgrade to use" : `Drag or click to add`}
    >
      {def.tier === "pro" && <span className="pro-tag">PRO</span>}
      <div className="wicon"><LIcon size={22} stroke={1.75} /></div>
      <div className="wlabel">{def.label}</div>
    </div>
  );
}

window.LeftPanel = LeftPanel;

// ——————— Theme helpers ———————

const CUSTOM_PALETTES = [
  { name: "Ivory Blush", colors: { bg: "#F5EDE5", ink: "#2E2520", accent: "#B68A6A" } },
  { name: "Sage & Cream", colors: { bg: "#EFEBDD", ink: "#394238", accent: "#738C6B" } },
  { name: "Midnight Noir", colors: { bg: "#0F0F12", ink: "#F0E9DD", accent: "#C9A876" } },
  { name: "Dusty Rose", colors: { bg: "#F2E4E0", ink: "#3A262A", accent: "#C28A88" } },
  { name: "Emerald", colors: { bg: "#EDE8D8", ink: "#1F3A2F", accent: "#4B7A58" } },
  { name: "Indigo", colors: { bg: "#ECE9DF", ink: "#1A2440", accent: "#8B6FCC" } },
];

function CustomColorInput({ label, value, onChange }) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="color-row">
        <div className="color-chip" style={{ background: value }}>
          <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
        </div>
        <input className="input" style={{ flex: 1, fontFamily: "var(--font-mono)", fontSize: 12 }}
          value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  );
}

function FontPicker({ label, category, value, onChange, disabled }) {
  const fonts = window.GOOGLE_FONTS.filter((f) => f.category === category);
  return (
    <div className="field">
      <label>{label}</label>
      <select
        className="select"
        disabled={disabled}
        value={value || ""}
        onChange={(e) => onChange(e.target.value || null)}
        style={value ? { fontFamily: `'${value}', serif` } : null}
      >
        <option value="">Template default</option>
        {fonts.map((f) => (
          <option key={f.family} value={f.family} style={{ fontFamily: `'${f.family}', serif` }}>
            {f.family}
          </option>
        ))}
      </select>
    </div>
  );
}
