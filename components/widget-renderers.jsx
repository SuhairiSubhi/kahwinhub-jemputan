// Render widgets. Supports per-widget textColor override + custom theme CSS vars.

const { useState, useEffect, useRef } = React;

function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s };
}

function Pad2({ n }) { return <>{String(n).padStart(2, "0")}</>; }

function Ornament({ template }) {
  if (template === "botanical") return <span className="ornament" />;
  if (template === "ivory" || template === "custom") return <div className="ornament"><span>✦</span></div>;
  return null;
}

function colorStyle(textColor) {
  return textColor ? { color: textColor } : null;
}

// ——————— HERO ———————
function HeroWidget({ props, template }) {
  const bg = props.backgroundImage;
  const welcome = props.welcomeImage;
  const first = props.brideName || "Amelia";
  const second = props.groomName || "Oliver";
  const cs = colorStyle(props.textColor);
  const idAttr = "section-hero";

  if (template === "editorial") {
    return (
      <div className="hero" id={idAttr} style={cs}>
        <div className="hero-bg" style={{ background: bg ? `url(${bg}) center/cover` : "linear-gradient(135deg, #1a1a1a 0%, #2a2420 60%, #3a2e24 100%)" }} />
        <div className="hero-top"><div className="pre">{props.preText || "The wedding"}</div></div>
        <div className="hero-bottom">
          {welcome && (
            <div className="hero-welcome" style={{ backgroundImage: `url(${welcome})` }} />
          )}
          <h1 className="couple">{first}<br/><span className="amp">& </span>{second}</h1>
          <div className="date-line"><span>{props.date || "14 June 2026"}</span><span>Kuala Lumpur</span></div>
        </div>
      </div>
    );
  }
  if (template === "botanical") {
    return (
      <div className="hero" id={idAttr} style={cs}>
        <div className="hero-bg" style={{ background: bg ? `url(${bg}) center/cover` : "linear-gradient(180deg, #d8dcc9, #e8e3d6)" }} />
        <div className="hero-content">
          <div className="pre">{props.preText || "Together with their families"}</div>
          {welcome && <div className="hero-welcome" style={{ backgroundImage: `url(${welcome})` }} />}
          <div className="couple-first">{first}</div>
          <div className="amp">&</div>
          <div className="couple-second">{second}</div>
          <div className="date-line">{props.date || "14 · 06 · 2026"}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="hero" id={idAttr} style={cs}>
      <div className="hero-bg" style={{ background: bg ? `url(${bg}) center/cover` : "linear-gradient(180deg, #8a7258 0%, #3a2e24 100%)" }} />
      <div className="hero-content">
        <div className="pre">{props.preText || "The wedding of"}</div>
        {welcome && <div className="hero-welcome" style={{ backgroundImage: `url(${welcome})` }} />}
        <div className="couple">{first}<span className="amp">&</span>{second}</div>
        <div className="date-line">{props.date || "Saturday · 14 June 2026"}</div>
      </div>
    </div>
  );
}

function HeadingWidget({ props, template }) {
  const imgBg = props.useImageBg && props.backgroundImage;
  const cs = colorStyle(props.textColor);
  return (
    <div className={`section-bg ${imgBg ? "with-image" : ""}`} id="section-heading"
      style={{ ...(imgBg ? { backgroundImage: `url(${props.backgroundImage})` } : null), ...cs }}>
      <div style={{ textAlign: props.align || "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        {props.title && <h2>{props.title}</h2>}
        <Ornament template={template} />
        {props.body && <p style={{ margin: 0, lineHeight: 1.6, opacity: 0.85 }}>{props.body}</p>}
      </div>
    </div>
  );
}

function DateTimeWidget({ props, template }) {
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg" id="section-datetime" style={cs}>
      <div style={{ textAlign: props.align || "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.date}</h2>
        <Ornament template={template} />
        <div style={{ fontFamily: "var(--font-ui)", fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 6 }}>{props.time}</div>
        {props.note && <p style={{ margin: "14px 0 0", fontSize: 13, opacity: 0.7, lineHeight: 1.5 }}>{props.note}</p>}
      </div>
    </div>
  );
}

function VenueWidget({ props, template }) {
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg alt" id="section-venue" style={cs}>
      <div style={{ textAlign: props.align || "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.name}</h2>
        <Ornament template={template} />
        <p style={{ margin: "0 0 6px", fontSize: 14, opacity: 0.9, lineHeight: 1.5 }}>{props.address}</p>
        {props.note && <p style={{ margin: "14px 0 0", fontSize: 12, opacity: 0.65, lineHeight: 1.5 }}>{props.note}</p>}
      </div>
    </div>
  );
}

function ProgrammeWidget({ props, template }) {
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg" id="section-programme" style={cs}>
      <div style={{ textAlign: "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.title}</h2>
        <Ornament template={template} />
      </div>
      <div className="tpl-program">
        {(props.items || []).map((it, i) => (
          <div key={i} className="tpl-program-item">
            <div className="tpl-program-time">{it.time}</div>
            <div style={{ flex: 1 }}>
              <div className="tpl-program-title">{it.title}</div>
              {it.desc && <span className="tpl-program-desc">{it.desc}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MapWidget({ props, template }) {
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg alt" id="section-map" style={cs}>
      <div style={{ textAlign: "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.title}</h2>
        <Ornament template={template} />
        <p style={{ margin: "0 0 8px", fontSize: 13, opacity: 0.8 }}>{props.address}</p>
      </div>
      <div className="tpl-map"><div className="pin" /></div>
    </div>
  );
}

function MessageWallWidget({ props, template }) {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState(props.messages || []);
  const submit = (e) => { e.preventDefault(); if (!input.trim()) return; setMsgs([{ name: "You", text: input }, ...msgs]); setInput(""); };
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg" id="section-messagewall" style={cs}>
      <div style={{ textAlign: "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.title}</h2>
        <Ornament template={template} />
      </div>
      <form onSubmit={submit} className="tpl-rsvp" style={{ marginTop: 18 }}>
        <input placeholder="Your name" style={{ marginBottom: 8 }} />
        <textarea placeholder="Leave a warm message for the couple..." rows={3} value={input} onChange={(e) => setInput(e.target.value)} />
        <button type="submit" className="submit"><span>Send wishes</span></button>
      </form>
      <div className="tpl-msgwall">
        {msgs.map((m, i) => (<div key={i} className="tpl-msgwall-item"><div className="m-name">{m.name}</div><div className="m-text">{m.text}</div></div>))}
      </div>
    </div>
  );
}

function CountdownWidget({ props, template }) {
  const { d, h, m, s } = useCountdown(props.targetDate);
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg alt" id="section-countdown" style={cs}>
      <div style={{ textAlign: "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <div className="tpl-countdown">
          <div className="cd-box"><span className="cd-num">{d}</span><span className="cd-lbl">Days</span></div>
          <div className="cd-box"><span className="cd-num"><Pad2 n={h} /></span><span className="cd-lbl">Hrs</span></div>
          <div className="cd-box"><span className="cd-num"><Pad2 n={m} /></span><span className="cd-lbl">Min</span></div>
          <div className="cd-box"><span className="cd-num"><Pad2 n={s} /></span><span className="cd-lbl">Sec</span></div>
        </div>
      </div>
    </div>
  );
}

function GalleryWidget({ props, template }) {
  const photos = props.photos || [];
  const cellColors = [
    "linear-gradient(135deg,#d8cfc0,#b5a68e)", "linear-gradient(135deg,#c5b8a4,#a89782)",
    "linear-gradient(135deg,#e6dccc,#c9bca6)", "linear-gradient(135deg,#b8a892,#8e7d66)",
    "linear-gradient(135deg,#d2c6b2,#ae9f87)", "linear-gradient(135deg,#c0b19c,#9c8a74)",
  ];
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg" id="section-gallery" style={cs}>
      <div style={{ textAlign: "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.title}</h2>
        <Ornament template={template} />
      </div>
      <div className="tpl-gallery">
        {photos.map((p, i) => (
          <div key={i} className="g-cell" style={{ background: p ? `url(${p}) center/cover` : cellColors[i % cellColors.length] }} />
        ))}
      </div>
    </div>
  );
}

function extractYouTubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

// Music: floating button opens a YouTube video overlay (ToS-compliant — shows the video)
function MusicWidget({ props }) {
  const [open, setOpen] = useState(false);
  const [autoOpened, setAutoOpened] = useState(false);
  const videoId = extractYouTubeId(props.youtubeUrl);

  // Autoplay: on first user interaction anywhere on page, auto-open the player (browsers require gesture)
  useEffect(() => {
    if (!props.autoplay || autoOpened) return;
    const onInteract = () => {
      setOpen(true);
      setAutoOpened(true);
    };
    window.addEventListener("pointerdown", onInteract, { once: true });
    return () => window.removeEventListener("pointerdown", onInteract);
  }, [props.autoplay, autoOpened]);

  if (!videoId) return null;
  return (
    <>
      <button
        className={`tpl-music ${open ? "playing" : ""}`}
        onClick={() => setOpen(true)}
        title={props.trackName}
        style={{ bottom: 84 }}
      >
        <Icons.Music size={16} />
      </button>
      {open && (
        <div className="yt-overlay" onClick={() => setOpen(false)}>
          <div className="yt-frame" onClick={(e) => e.stopPropagation()}>
            <button className="yt-close" onClick={() => setOpen(false)}><Icons.X size={16} /></button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={props.trackName}
              frameBorder="0"
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />
            <div className="yt-label">{props.trackName}</div>
          </div>
        </div>
      )}
    </>
  );
}

function RsvpWidget({ props, template }) {
  const [attending, setAttending] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const cs = colorStyle(props.textColor);
  if (submitted) {
    return (
      <div className="section-bg alt" id="section-rsvp" style={cs}>
        <div style={{ textAlign: "center" }}>
          <span className="sect-label">Thank you</span>
          <h2>Your RSVP is in</h2>
          <Ornament template={template} />
          <p style={{ margin: 0, opacity: 0.75, fontSize: 13 }}>We can't wait to celebrate with you.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="section-bg alt" id="section-rsvp" style={cs}>
      <div style={{ textAlign: "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.title}</h2>
        <Ornament template={template} />
        <p style={{ margin: "0 0 6px", fontSize: 12, opacity: 0.7 }}>Please respond by {props.deadline}</p>
      </div>
      <form className="tpl-rsvp" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
        <div className="row">
          <input placeholder="Full name" required />
          <input placeholder="Phone" />
        </div>
        <div className="seg">
          <button type="button" className={`seg-btn ${attending === "yes" ? "on" : ""}`} onClick={() => setAttending("yes")}><span>✓ Joyfully accepts</span></button>
          <button type="button" className={`seg-btn ${attending === "no" ? "on" : ""}`} onClick={() => setAttending("no")}><span>Regretfully declines</span></button>
        </div>
        {attending === "yes" && props.collectPax && (
          <div className="row">
            <select><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option></select>
            {props.collectMeal && (<select><option>Standard</option><option>Vegetarian</option><option>Halal</option><option>Gluten-free</option></select>)}
          </div>
        )}
        <textarea placeholder="A note for the couple (optional)" rows={2} />
        <button type="submit" className="submit"><span>Send RSVP</span></button>
      </form>
    </div>
  );
}

function GiftWidget({ props, template }) {
  const [copied, setCopied] = useState(null);
  const copy = (txt, idx) => { navigator.clipboard?.writeText(txt); setCopied(idx); setTimeout(() => setCopied(null), 1400); };
  const cs = colorStyle(props.textColor);
  return (
    <div className="section-bg" id="section-gift" style={cs}>
      <div style={{ textAlign: "center" }}>
        {props.label && <span className="sect-label">{props.label}</span>}
        <h2>{props.title}</h2>
        <Ornament template={template} />
        {props.note && <p style={{ margin: "0 0 6px", fontSize: 13, opacity: 0.8, lineHeight: 1.5 }}>{props.note}</p>}
      </div>
      <div className="tpl-gift">
        {(props.accounts || []).map((a, i) => (
          <div key={i} className="tpl-gift-card">
            <div className="tpl-gift-icon" />
            <div className="tpl-gift-info" style={{ flex: 1 }}>
              <div className="g-bank">{a.bank}</div>
              <div className="g-num">{a.number}</div>
              <div className="g-name">{a.name}</div>
            </div>
            <button className="submit" style={{ width: "auto", margin: 0, padding: "8px 12px" }} onClick={() => copy(a.number, i)}>
              <span>{copied === i ? "Copied!" : "Copy"}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Bottom Menu widget — fixed nav, jumps to sections within the invite-scroll container
function MenuWidget({ props, allWidgets }) {
  const scrollTo = (targetType) => {
    const host = document.activeElement?.closest(".invite-scroll")
      || document.querySelector(".invite-scroll");
    if (!host) return;
    const el = host.querySelector(`#section-${targetType}`);
    if (el) {
      host.scrollTo({ top: el.offsetTop - 0, behavior: "smooth" });
    }
  };
  // Only show items whose target widget exists in the page
  const existingTypes = new Set((allWidgets || []).map((w) => w.type));
  const items = (props.items || []).filter((it) => existingTypes.has(it.targetType));
  return (
    <nav className="tpl-menu">
      {items.map((it, i) => {
        const I = Icons[it.icon] || Icons.Layout;
        return (
          <button key={i} onClick={() => scrollTo(it.targetType)} className="tpl-menu-item">
            <I size={15} stroke={1.75} />
            <span>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function WidgetRenderer({ widget, template, allWidgets }) {
  const byType = {
    hero: HeroWidget, heading: HeadingWidget, datetime: DateTimeWidget, venue: VenueWidget,
    programme: ProgrammeWidget, map: MapWidget, messagewall: MessageWallWidget,
    countdown: CountdownWidget, gallery: GalleryWidget, music: MusicWidget,
    rsvp: RsvpWidget, gift: GiftWidget, menu: MenuWidget,
  };
  const C = byType[widget.type];
  if (!C) return null;
  return <C props={widget.props} template={template} allWidgets={allWidgets} />;
}

window.WidgetRenderer = WidgetRenderer;
