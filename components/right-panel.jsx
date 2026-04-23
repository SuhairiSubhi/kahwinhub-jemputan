// Right properties panel — contextual per widget

const { useState: useState_R, useRef: useRef_R } = React;

function RightPanel({ widget, onChange, onDelete, onDuplicate, tier }) {
  if (!widget) {
    return (
      <aside className="right-panel">
        <div className="right-panel-header">
          <div className="r-title">
            <Icons.Settings size={15} /> Properties
          </div>
        </div>
        <div style={{ padding: "60px 22px", textAlign: "center", color: "var(--text-tertiary)" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--bg-subtle)", margin: "0 auto 14px", display: "grid", placeItems: "center" }}>
            <Icons.Layout size={22} />
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4, fontWeight: 500 }}>Select a widget</div>
          <div style={{ fontSize: 12, lineHeight: 1.5 }}>Click any section on the canvas to edit its content, layout, and style.</div>
        </div>
      </aside>
    );
  }

  const def = WIDGET_CATALOG[widget.type];
  const LIcon = Icons[def?.icon] || Icons.Layout;

  const update = (key, val) => onChange({ ...widget, props: { ...widget.props, [key]: val } });

  return (
    <aside className="right-panel">
      <div className="right-panel-header">
        <div className="r-title">
          <LIcon size={15} /> {def.label}
          {def.tier === "pro" && <span className="r-badge" style={{ background: "var(--pro-subtle)", color: "var(--pro-text)" }}>PRO</span>}
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          <button className="icon-btn" onClick={onDuplicate} title="Duplicate"><Icons.Copy size={14} /></button>
          {!def.isStructural && (
            <button className="icon-btn" onClick={onDelete} title="Delete"><Icons.Trash size={14} /></button>
          )}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto" }}>
        <PropsForWidget widget={widget} update={update} />
        {widget.type !== "hero" && widget.type !== "music" && widget.type !== "menu" && (
          <Section title="Style" defaultOpen={false}>
            <ColorField
              label="Text color (override)"
              value={widget.props.textColor}
              onChange={(v) => update("textColor", v)}
            />
          </Section>
        )}
      </div>
    </aside>
  );
}

function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState_R(defaultOpen);
  return (
    <div className={`prop-section ${open ? "" : "collapsed"}`}>
      <div className="prop-section-head" onClick={() => setOpen(!open)}>
        <h4>{title}</h4>
        <span className="chev"><Icons.ChevDown size={14} /></span>
      </div>
      <div className="prop-section-body">{children}</div>
    </div>
  );
}

function ImageUpload({ value, onChange, label = "Background image", aspect }) {
  const ref = useRef_R();
  return (
    <div className="field">
      <label>{label}</label>
      <div
        className={`upload-zone ${value ? "has-image" : ""}`}
        style={{
          backgroundImage: value ? `url(${value})` : null,
          aspectRatio: aspect || undefined,
        }}
        onClick={() => ref.current?.click()}
      >
        {!value && (
          <>
            <Icons.Upload size={18} color="var(--text-tertiary)" />
            <div className="upload-hint"><strong>Click to upload</strong> or drag an image</div>
            <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>JPG, PNG · max 5MB</div>
          </>
        )}
        {value && <button className="replace-btn" onClick={(e) => { e.stopPropagation(); ref.current?.click(); }}>Replace</button>}
        <input
          ref={ref}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => {
            const f = e.target.files[0];
            if (!f) return;
            const r = new FileReader();
            r.onload = () => onChange(r.result);
            r.readAsDataURL(f);
          }}
        />
      </div>
      {value && (
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => onChange(null)}
          style={{ alignSelf: "flex-start", padding: "2px 0", fontSize: 11 }}
        >
          Remove image
        </button>
      )}
    </div>
  );
}

function AlignGrid({ value = "center-center", onChange }) {
  const cells = [
    "top-left", "top-center", "top-right",
    "center-left", "center-center", "center-right",
    "bottom-left", "bottom-center", "bottom-right",
  ];
  return (
    <div className="field">
      <label>Text position</label>
      <div className="alignment-grid">
        {cells.map((c) => (
          <div
            key={c}
            className={`alignment-cell ${value === c ? "active" : ""}`}
            onClick={() => onChange(c)}
            title={c}
          >
            <span className="dot" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ColorField({ label, value, onChange, allowNone = true, defaultColor = "#888888" }) {
  const display = value || defaultColor;
  return (
    <div className="field">
      <label>{label}</label>
      <div className="color-row">
        <div className={`color-chip ${!value && allowNone ? "none" : ""}`} style={value ? { background: display } : null}>
          <input type="color" value={display} onChange={(e) => onChange(e.target.value)} />
        </div>
        <input className="input" style={{ flex: 1, fontFamily: "var(--font-mono)", fontSize: 12 }}
          value={value || ""} placeholder={allowNone ? "Template default" : display}
          onChange={(e) => onChange(e.target.value || (allowNone ? null : defaultColor))} />
        {allowNone && value && <button className="color-reset" onClick={() => onChange(null)}>Reset</button>}
      </div>
    </div>
  );
}

function PropsForWidget({ widget, update }) {
  const { type, props } = widget;

  if (type === "hero") {
    return (
      <>
        <Section title="Content">
          <div className="field">
            <label>Pre-text</label>
            <input className="input" value={props.preText} onChange={(e) => update("preText", e.target.value)} />
          </div>
          <div className="field-row">
            <div className="field">
              <label>First name</label>
              <input className="input" value={props.brideName} onChange={(e) => update("brideName", e.target.value)} />
            </div>
            <div className="field">
              <label>Second name</label>
              <input className="input" value={props.groomName} onChange={(e) => update("groomName", e.target.value)} />
            </div>
          </div>
          <div className="field">
            <label>Date line</label>
            <input className="input" value={props.date} onChange={(e) => update("date", e.target.value)} />
          </div>
        </Section>
        <Section title="Background">
          <ImageUpload value={props.welcomeImage} onChange={(v) => update("welcomeImage", v)} label="Welcome photo (circular portrait above names)" aspect="1/1" />
          <ImageUpload value={props.backgroundImage} onChange={(v) => update("backgroundImage", v)} label="Landing background image (cover)" aspect="9/16" />
          <div className="field">
            <label>Overlay <span style={{ color: "var(--text-tertiary)" }}>{Math.round((props.overlay || 0) * 100)}%</span></label>
            <input className="slider" type="range" min={0} max={1} step={0.05} value={props.overlay || 0} onChange={(e) => update("overlay", parseFloat(e.target.value))} />
          </div>
        </Section>
        <Section title="Layout">
          <AlignGrid value={props.align} onChange={(v) => update("align", v)} />
        </Section>
        <Section title="Style" defaultOpen={false}>
          <ColorField label="Text color (override)" value={props.textColor} onChange={(v) => update("textColor", v)} />
        </Section>
      </>
    );
  }

  if (type === "heading") {
    return (
      <>
        <Section title="Content">
          <div className="field"><label>Eyebrow label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
          <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update("title", e.target.value)} /></div>
          <div className="field"><label>Body</label><textarea className="textarea" value={props.body} onChange={(e) => update("body", e.target.value)} /></div>
        </Section>
        <Section title="Background">
          <div className="toggle-field">
            <div><div className="tf-label">Use image background</div><div className="tf-desc">Photo behind this section</div></div>
            <div className={`toggle ${props.useImageBg ? "on" : ""}`} onClick={() => update("useImageBg", !props.useImageBg)} />
          </div>
          {props.useImageBg && <ImageUpload value={props.backgroundImage} onChange={(v) => update("backgroundImage", v)} label="Section image" aspect="4/3" />}
        </Section>
        <Section title="Alignment">
          <div className="field">
            <label>Text align</label>
            <div className="device-switcher" style={{ background: "var(--bg-subtle)" }}>
              {["left","center","right"].map((a) => (
                <button key={a} className={props.align === a ? "active" : ""} onClick={() => update("align", a)}>
                  {a[0].toUpperCase() + a.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </Section>
      </>
    );
  }

  if (type === "datetime") {
    return (
      <Section title="Content">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
        <div className="field"><label>Date</label><input className="input" value={props.date} onChange={(e) => update("date", e.target.value)} /></div>
        <div className="field"><label>Time</label><input className="input" value={props.time} onChange={(e) => update("time", e.target.value)} /></div>
        <div className="field"><label>Note</label><textarea className="textarea" value={props.note} onChange={(e) => update("note", e.target.value)} /></div>
      </Section>
    );
  }

  if (type === "venue") {
    return (
      <Section title="Content">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
        <div className="field"><label>Venue name</label><input className="input" value={props.name} onChange={(e) => update("name", e.target.value)} /></div>
        <div className="field"><label>Address</label><textarea className="textarea" value={props.address} onChange={(e) => update("address", e.target.value)} /></div>
        <div className="field"><label>Note</label><textarea className="textarea" value={props.note} onChange={(e) => update("note", e.target.value)} /></div>
      </Section>
    );
  }

  if (type === "programme") {
    const items = props.items || [];
    return (
      <>
        <Section title="Heading">
          <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
          <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update("title", e.target.value)} /></div>
        </Section>
        <Section title={`Items · ${items.length}`}>
          {items.map((it, i) => (
            <div key={i} style={{ border: "1px solid var(--border)", borderRadius: 6, padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11, fontWeight: 500, color: "var(--text-secondary)" }}>Item {i + 1}</span>
                <button className="icon-btn" style={{ width: 22, height: 22 }} onClick={() => update("items", items.filter((_, j) => j !== i))}>
                  <Icons.Trash size={12} />
                </button>
              </div>
              <input className="input" placeholder="Time" value={it.time} onChange={(e) => update("items", items.map((x, j) => j === i ? { ...x, time: e.target.value } : x))} />
              <input className="input" placeholder="Title" value={it.title} onChange={(e) => update("items", items.map((x, j) => j === i ? { ...x, title: e.target.value } : x))} />
              <input className="input" placeholder="Description" value={it.desc} onChange={(e) => update("items", items.map((x, j) => j === i ? { ...x, desc: e.target.value } : x))} />
            </div>
          ))}
          <button className="btn btn-secondary btn-sm" style={{ justifyContent: "center" }} onClick={() => update("items", [...items, { time: "", title: "New item", desc: "" }])}>
            <Icons.Plus size={12} /> Add item
          </button>
        </Section>
      </>
    );
  }

  if (type === "map") {
    return (
      <Section title="Content">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
        <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update("title", e.target.value)} /></div>
        <div className="field"><label>Address</label><textarea className="textarea" value={props.address} onChange={(e) => update("address", e.target.value)} /></div>
      </Section>
    );
  }

  if (type === "messagewall") {
    return (
      <Section title="Content">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
        <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update("title", e.target.value)} /></div>
        <div style={{ fontSize: 11, color: "var(--text-tertiary)", lineHeight: 1.5 }}>
          Sample messages render in preview. Real guest entries are collected after publishing.
        </div>
      </Section>
    );
  }

  if (type === "countdown") {
    return (
      <Section title="Countdown">
        <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
        <div className="field">
          <label>Target date & time</label>
          <input className="input" type="datetime-local" value={props.targetDate} onChange={(e) => update("targetDate", e.target.value)} />
        </div>
      </Section>
    );
  }

  if (type === "gallery") {
    const photos = props.photos || [];
    return (
      <>
        <Section title="Heading">
          <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
          <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update("title", e.target.value)} /></div>
        </Section>
        <Section title={`Photos · ${photos.filter(Boolean).length}/${photos.length}`}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
            {photos.map((p, i) => (
              <ImageUploadMini
                key={i}
                value={p}
                onChange={(v) => update("photos", photos.map((x, j) => j === i ? v : x))}
              />
            ))}
          </div>
          <button className="btn btn-secondary btn-sm" style={{ justifyContent: "center" }} onClick={() => update("photos", [...photos, null])}>
            <Icons.Plus size={12} /> Add photo slot
          </button>
        </Section>
      </>
    );
  }

  if (type === "music") {
    return (
      <Section title="Background music">
        <div className="field">
          <label><Icons.Globe size={11} /> YouTube URL</label>
          <input className="input" value={props.youtubeUrl} onChange={(e) => update("youtubeUrl", e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
        </div>
        <div className="field"><label>Track name (shown on hover)</label><input className="input" value={props.trackName} onChange={(e) => update("trackName", e.target.value)} /></div>
        <div className="toggle-field">
          <div><div className="tf-label">Autoplay on load</div><div className="tf-desc">Opens the player on first interaction</div></div>
          <div className={`toggle ${props.autoplay ? "on" : ""}`} onClick={() => update("autoplay", !props.autoplay)} />
        </div>
        <div style={{ fontSize: 11, color: "var(--text-tertiary)", lineHeight: 1.5, padding: 8, background: "var(--bg-subtle)", borderRadius: 4 }}>
          Clicking the music button will display the YouTube video player (required by YouTube ToS).
        </div>
      </Section>
    );
  }

  if (type === "rsvp") {
    return (
      <>
        <Section title="Content">
          <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
          <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update("title", e.target.value)} /></div>
          <div className="field"><label>RSVP deadline</label><input className="input" value={props.deadline} onChange={(e) => update("deadline", e.target.value)} /></div>
        </Section>
        <Section title="Fields">
          <div className="toggle-field"><div className="tf-label">Collect party size</div><div className={`toggle ${props.collectPax ? "on" : ""}`} onClick={() => update("collectPax", !props.collectPax)} /></div>
          <div className="toggle-field"><div className="tf-label">Meal preference</div><div className={`toggle ${props.collectMeal ? "on" : ""}`} onClick={() => update("collectMeal", !props.collectMeal)} /></div>
        </Section>
      </>
    );
  }

  if (type === "gift") {
    const accs = props.accounts || [];
    return (
      <>
        <Section title="Content">
          <div className="field"><label>Label</label><input className="input" value={props.label} onChange={(e) => update("label", e.target.value)} /></div>
          <div className="field"><label>Title</label><input className="input" value={props.title} onChange={(e) => update("title", e.target.value)} /></div>
          <div className="field"><label>Note</label><textarea className="textarea" value={props.note} onChange={(e) => update("note", e.target.value)} /></div>
        </Section>
        <Section title={`Accounts · ${accs.length}`}>
          {accs.map((a, i) => (
            <div key={i} style={{ border: "1px solid var(--border)", borderRadius: 6, padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
              <input className="input" placeholder="Bank" value={a.bank} onChange={(e) => update("accounts", accs.map((x, j) => j === i ? { ...x, bank: e.target.value } : x))} />
              <input className="input" placeholder="Account no." value={a.number} onChange={(e) => update("accounts", accs.map((x, j) => j === i ? { ...x, number: e.target.value } : x))} />
              <input className="input" placeholder="Account name" value={a.name} onChange={(e) => update("accounts", accs.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} />
              <button className="btn btn-ghost btn-sm" onClick={() => update("accounts", accs.filter((_, j) => j !== i))} style={{ alignSelf: "flex-start" }}>
                <Icons.Trash size={12} /> Remove
              </button>
            </div>
          ))}
          <button className="btn btn-secondary btn-sm" style={{ justifyContent: "center" }} onClick={() => update("accounts", [...accs, { bank: "", number: "", name: "" }])}>
            <Icons.Plus size={12} /> Add account
          </button>
        </Section>
      </>
    );
  }

  return null;
}

function ImageUploadMini({ value, onChange }) {
  const ref = useRef_R();
  return (
    <div
      style={{
        aspectRatio: 1,
        background: value
          ? `url(${value}) center/cover`
          : "repeating-linear-gradient(45deg,#E5E0D7 0 6px,#DED8CD 6px 12px)",
        border: "1px solid var(--border)",
        borderRadius: 4,
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: "var(--text-tertiary)",
      }}
      onClick={() => ref.current?.click()}
    >
      {!value && <Icons.Plus size={14} />}
      <input
        ref={ref}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const f = e.target.files[0];
          if (!f) return;
          const r = new FileReader();
          r.onload = () => onChange(r.result);
          r.readAsDataURL(f);
        }}
      />
    </div>
  );
}

window.RightPanel = RightPanel;
