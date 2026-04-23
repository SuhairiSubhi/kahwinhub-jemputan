// Main App component — orchestrates editor ↔ preview ↔ published flow

const { useState: useStateA, useEffect: useEffectA, useMemo } = React;

const LS_KEY = "jemputan.builder.v1";

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}
function saveState(state) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
}

function App() {
  const initial = loadState();
  const defaultSettings = {
    slug: "amelia-and-oliver",
    removeBranding: false,
    customTheme: { bg: "#F4EFE8", ink: "#2B2520", accent: "#A0825B", backgroundImage: null },
    customFonts: { serif: null, script: null, ui: null },
  };
  const [mode, setMode] = useStateA(initial?.mode || "editor");
  const [tier, setTier] = useStateA(initial?.tier || "pro");
  const [templateId, setTemplateId] = useStateA(initial?.templateId || "ivory");
  const [widgets, setWidgets] = useStateA(initial?.widgets || window.DEFAULT_WIDGETS);
  const [selectedId, setSelectedId] = useStateA(initial?.selectedId || "w-hero");
  const [device, setDevice] = useStateA("mobile");
  const [zoom, setZoom] = useStateA(0.7);
  const [tab, setTab] = useStateA("widgets");
  const [templateModal, setTemplateModal] = useStateA(!initial);
  const [settings, setSettings] = useStateA({
    ...defaultSettings,
    ...(initial?.settings || {}),
    customTheme: { ...defaultSettings.customTheme, ...(initial?.settings?.customTheme || {}) },
    customFonts: { ...defaultSettings.customFonts, ...(initial?.settings?.customFonts || {}) },
  });

  // Dynamically load selected custom Google Fonts
  useEffectA(() => {
    const families = [];
    const cf = settings.customFonts || {};
    if (cf.serif)  families.push(cf.serif.replace(/ /g, "+") + ":wght@400;500;600");
    if (cf.script) families.push(cf.script.replace(/ /g, "+"));
    if (cf.ui)     families.push(cf.ui.replace(/ /g, "+") + ":wght@400;500;600");
    const link = document.getElementById("custom-font-link");
    if (link) {
      link.href = families.length
        ? `https://fonts.googleapis.com/css2?${families.map(f => "family=" + f).join("&")}&display=swap`
        : "";
    }
  }, [settings.customFonts]);

  // Push custom theme CSS vars
  useEffectA(() => {
    const ct = settings.customTheme || {};
    const root = document.documentElement;
    root.style.setProperty("--ct-bg", ct.bg || "#FFFFFF");
    root.style.setProperty("--ct-ink", ct.ink || "#111111");
    root.style.setProperty("--ct-accent", ct.accent || "#888888");
    if (settings.customFonts?.serif)  root.style.setProperty("--ct-font-serif",  `'${settings.customFonts.serif}', serif`);
    else root.style.removeProperty("--ct-font-serif");
    if (settings.customFonts?.script) root.style.setProperty("--ct-font-script", `'${settings.customFonts.script}', cursive`);
    else root.style.removeProperty("--ct-font-script");
    if (settings.customFonts?.ui)     root.style.setProperty("--ct-font-ui",     `'${settings.customFonts.ui}', sans-serif`);
    else root.style.removeProperty("--ct-font-ui");
  }, [settings.customTheme, settings.customFonts]);

  useEffectA(() => {
    saveState({ mode, tier, templateId, widgets, selectedId, settings });
  }, [mode, tier, templateId, widgets, selectedId, settings]);

  const selected = widgets.find((w) => w.id === selectedId) || null;

  const addWidget = (typeId, atIndex) => {
    const def = WIDGET_CATALOG[typeId];
    if (!def) return;
    if (def.tier === "pro" && tier === "basic") {
      alert("This is a Pro widget. Switch to Pro in the left panel to use it.");
      return;
    }
    const w = {
      id: `w-${typeId}-${Date.now()}`,
      type: typeId,
      props: JSON.parse(JSON.stringify(def.defaultProps)),
    };
    const idx = atIndex === undefined ? widgets.length : atIndex;
    const next = [...widgets.slice(0, idx), w, ...widgets.slice(idx)];
    setWidgets(next);
    setSelectedId(w.id);
  };

  const updateWidget = (updated) => {
    setWidgets(widgets.map((w) => w.id === updated.id ? updated : w));
  };
  const deleteWidget = () => {
    if (!selected) return;
    const def = WIDGET_CATALOG[selected.type];
    if (def?.isStructural) return;
    const next = widgets.filter((w) => w.id !== selected.id);
    setWidgets(next);
    setSelectedId(next[0]?.id || null);
  };
  const duplicateWidget = () => {
    if (!selected) return;
    const copy = { ...selected, id: `w-${selected.type}-${Date.now()}`, props: JSON.parse(JSON.stringify(selected.props)) };
    const idx = widgets.findIndex((w) => w.id === selected.id);
    setWidgets([...widgets.slice(0, idx + 1), copy, ...widgets.slice(idx + 1)]);
    setSelectedId(copy.id);
  };
  const reorderWidget = (from, to) => {
    if (from === to || from + 1 === to) return;
    const next = [...widgets];
    const [moved] = next.splice(from, 1);
    const insertAt = to > from ? to - 1 : to;
    next.splice(insertAt, 0, moved);
    setWidgets(next);
  };

  if (mode === "preview") {
    return (
      <PreviewMode
        widgets={widgets}
        templateId={templateId}
        onExit={() => setMode("editor")}
        onPublish={() => setMode("published")}
        device={device}
        setDevice={setDevice}
      />
    );
  }

  if (mode === "published") {
    return (
      <PublishedMode
        widgets={widgets}
        templateId={templateId}
        slug={settings.slug}
        onExit={() => setMode("editor")}
        settings={settings}
      />
    );
  }

  return (
    <div className="app">
      <Topbar
        onPreview={() => setMode("preview")}
        onPublish={() => setMode("published")}
        device={device}
        setDevice={setDevice}
        zoom={zoom}
        setZoom={setZoom}
        slug={settings.slug}
        templateId={templateId}
        onChangeTemplate={() => setTemplateModal(true)}
      />
      <div className="workspace">
        <LeftPanel
          tab={tab}
          setTab={setTab}
          tier={tier}
          setTier={setTier}
          widgets={widgets}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onAddWidget={(t) => addWidget(t)}
          templateId={templateId}
          setTemplateId={setTemplateId}
          settings={settings}
          setSettings={setSettings}
        />
        <Canvas
          widgets={widgets}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          templateId={templateId}
          onDropWidget={(type, idx) => addWidget(type, idx)}
          onReorder={reorderWidget}
          onAddWidget={addWidget}
          device={device}
          zoom={zoom}
          tier={tier}
        />
        <RightPanel
          widget={selected}
          onChange={updateWidget}
          onDelete={deleteWidget}
          onDuplicate={duplicateWidget}
          tier={tier}
        />
      </div>
      {templateModal && (
        <TemplateModal
          current={templateId}
          onPick={(id) => { setTemplateId(id); setTemplateModal(false); }}
          onClose={() => setTemplateModal(false)}
        />
      )}
    </div>
  );
}

function Topbar({ onPreview, onPublish, device, setDevice, zoom, setZoom, slug, templateId, onChangeTemplate }) {
  const tplName = TEMPLATES.find((t) => t.id === templateId)?.name;
  return (
    <div className="topbar">
      <div className="topbar-section">
        <div className="brand">
          <div className="brand-mark">j</div>
          <div className="brand-name">jemputan</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onChangeTemplate}>
          <Icons.Palette size={13} /> {tplName} <Icons.ChevDown size={12} />
        </button>
        <div className="divider-v" />
        <div className="project-chip">
          <span>Draft</span>
          <span className="sep">/</span>
          <strong>{slug}</strong>
        </div>
        <span className="save-status">
          <span className="dot" /> Saved
        </span>
      </div>

      <div className="topbar-section center">
        <div className="device-switcher">
          <button className={device === "mobile" ? "active" : ""} onClick={() => setDevice("mobile")}><Icons.Phone size={13} /> Mobile</button>
          <button className={device === "tablet" ? "active" : ""} onClick={() => setDevice("tablet")}><Icons.Tablet size={13} /></button>
          <button className={device === "desktop" ? "active" : ""} onClick={() => setDevice("desktop")}><Icons.Desktop size={13} /></button>
        </div>
        <div className="zoom-control">
          <button onClick={() => setZoom(Math.max(0.3, zoom - 0.1))}><Icons.Minus size={12} /></button>
          <div className="val">{Math.round(zoom * 100)}%</div>
          <button onClick={() => setZoom(Math.min(1.2, zoom + 0.1))}><Icons.Plus size={12} /></button>
        </div>
      </div>

      <div className="topbar-section right">
        <button className="icon-btn"><Icons.Undo size={15} /></button>
        <button className="icon-btn"><Icons.Redo size={15} /></button>
        <div className="divider-v" />
        <button className="btn btn-secondary" onClick={onPreview}>
          <Icons.Eye size={13} /> Preview
        </button>
        <button className="btn btn-accent" onClick={onPublish}>
          <Icons.Globe size={13} /> Publish
        </button>
      </div>
    </div>
  );
}

function TemplateModal({ current, onPick, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Choose a template</h2>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2 }}>
              Pick an aesthetic — you can switch anytime from the Theme panel.
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}><Icons.X size={16} /></button>
        </div>
        <div className="modal-body">
          <div className="template-grid">
            {TEMPLATES.map((t) => (
              <div
                key={t.id}
                className={`template-card ${current === t.id ? "active" : ""}`}
                onClick={() => onPick(t.id)}
              >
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
  );
}

function TemplateThumbnail({ id }) {
  if (id === "ivory") {
    return (
      <div style={{
        width: "100%", height: "100%",
        background: "linear-gradient(180deg, rgba(40,32,24,0.3), rgba(20,14,8,0.7)), linear-gradient(135deg, #c9b597, #8a7258)",
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        padding: "18px 14px",
        color: "white",
        fontFamily: "var(--font-serif-a)",
      }}>
        <div style={{ fontSize: 8, letterSpacing: "0.25em", textTransform: "uppercase", opacity: 0.8, marginBottom: 8, fontFamily: "var(--font-ui)" }}>The wedding of</div>
        <div style={{ fontSize: 22, lineHeight: 1 }}>Amelia</div>
        <div style={{ fontFamily: "var(--font-script)", fontSize: 20, margin: "2px 0" }}>&</div>
        <div style={{ fontSize: 22, lineHeight: 1 }}>Oliver</div>
      </div>
    );
  }
  if (id === "botanical") {
    return (
      <div style={{
        width: "100%", height: "100%",
        background: "linear-gradient(180deg, #c9cfb4, #e8e3d6)",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        color: "#3C4A3F",
        fontFamily: "var(--font-serif-b)",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 8, letterSpacing: "0.3em", textTransform: "uppercase", color: "#6B8269", marginBottom: 14, fontFamily: "var(--font-ui)" }}>Together</div>
        <div style={{ fontSize: 28, lineHeight: 1 }}>Amelia</div>
        <div style={{ fontFamily: "var(--font-script)", fontSize: 22, color: "#6B8269" }}>&</div>
        <div style={{ fontSize: 28, lineHeight: 1 }}>Oliver</div>
      </div>
    );
  }
  if (id === "custom") {
    return (
      <div style={{
        width: "100%", height: "100%",
        background: "linear-gradient(135deg, #F4EFE8, #E8DFD5)",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        color: "#2B2520",
        fontFamily: "var(--font-serif-a)",
        textAlign: "center",
        gap: 6,
      }}>
        <Icons.Palette size={28} color="#A0825B" />
        <div style={{ fontSize: 12, fontWeight: 500 }}>Your colors</div>
        <span className="pro-lock-badge"><Icons.Crown size={9} /> Pro</span>
      </div>
    );
  }
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#0F0F0F",
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "16px 14px",
      color: "white",
      fontFamily: "var(--font-editorial)",
    }}>
      <div style={{ fontSize: 8, letterSpacing: "0.35em", textTransform: "uppercase", color: "#C9A876", fontFamily: "var(--font-ui)" }}>Wedding 2026</div>
      <div>
        <div style={{ fontSize: 28, lineHeight: 0.9, letterSpacing: "-0.02em" }}>Amelia</div>
        <div style={{ fontSize: 28, lineHeight: 0.9, letterSpacing: "-0.02em" }}><em style={{ color: "#C9A876", fontWeight: 300 }}>&</em> Oliver</div>
      </div>
    </div>
  );
}

window.App = App;
