// Preview mode & Published page — share same rendering as canvas but different chrome
// Auto-fit to viewport: phone/device is scaled down to fit available height.

const { useState: useState_V, useEffect: useEffect_V, useRef: useRef_V } = React;

function useFitScale(width, height, topOffset = 80, bottomOffset = 40) {
  const [scale, setScale] = useState_V(1);
  useEffect_V(() => {
    const compute = () => {
      const availH = window.innerHeight - topOffset - bottomOffset;
      const availW = window.innerWidth - 80;
      const s = Math.min(1, availH / height, availW / width);
      setScale(s);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [width, height, topOffset, bottomOffset]);
  return scale;
}

function PreviewMode({ widgets, templateId, onExit, onPublish, device, setDevice }) {
  const dims = {
    mobile: { w: 390, h: 844, frameW: 410, frameH: 864 },
    tablet: { w: 768, h: 1024, frameW: 768, frameH: 1024 },
    desktop: { w: 1200, h: 800, frameW: 1200, frameH: 800 },
  };
  const d = dims[device];
  const scale = useFitScale(d.frameW, d.frameH, 100, 60);

  return (
    <div className="preview-stage">
      <div className="mode-bar">
        <button className="active"><Icons.Eye size={13} /> Preview</button>
        <div className="device-switcher" style={{ background: "var(--bg-subtle)" }}>
          <button className={device === "mobile" ? "active" : ""} onClick={() => setDevice("mobile")}><Icons.Phone size={12} /></button>
          <button className={device === "tablet" ? "active" : ""} onClick={() => setDevice("tablet")}><Icons.Tablet size={12} /></button>
          <button className={device === "desktop" ? "active" : ""} onClick={() => setDevice("desktop")}><Icons.Desktop size={12} /></button>
        </div>
        <div className="divider-v" />
        <button onClick={onExit}><Icons.ChevLeft size={13} /> Back to editor</button>
        <button onClick={onPublish} style={{ background: "var(--accent)", color: "white" }}>
          <Icons.Globe size={13} /> Publish
        </button>
      </div>

      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 20,
        width: "100%",
        minHeight: 0,
      }}>
        <div style={{
          width: d.frameW * scale,
          height: d.frameH * scale,
          position: "relative",
          flexShrink: 0,
        }}>
          <div style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            width: d.frameW,
            height: d.frameH,
          }}>
            {device === "mobile" ? (
              <div className="phone-frame" style={{ boxShadow: "var(--shadow-xl)" }}>
                <div className="phone-notch" />
                <div className="phone-screen">
                  <div className={`invite-scroll tpl-${templateId}`}>
                    {widgets.map((w) => <WidgetRenderer key={w.id} widget={w} template={templateId} allWidgets={widgets} />)}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{
                width: d.w, height: d.h,
                background: "white",
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: "var(--shadow-xl)",
              }}>
                <div className={`invite-scroll tpl-${templateId}`} style={{ height: "100%" }}>
                  {widgets.map((w) => <WidgetRenderer key={w.id} widget={w} template={templateId} allWidgets={widgets} />)}
                </div>
              </div>
            )}
          </div>
        </div>
        <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 14 }}>
          This is how guests will see your invitation · Scroll inside the frame
        </div>
      </div>
    </div>
  );
}

function PublishedMode({ widgets, templateId, slug, onExit, settings }) {
  const frameW = 410, frameH = 864;
  const scale = useFitScale(frameW, frameH, 80, 40);
  return (
    <div className="published-stage">
      <div className="published-topbar">
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FEBC2E" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }} />
        </div>
        <div className="published-url">
          <span className="lock"><Icons.Lock size={11} /></span>
          <span>jemputan.me/i/{slug || "your-wedding"}</span>
        </div>
        <button className="btn btn-sm" style={{ background: "rgba(255,255,255,0.1)", color: "white" }}>
          <Icons.Share size={12} /> Share
        </button>
        <button className="btn btn-sm" style={{ background: "rgba(255,255,255,0.1)", color: "white" }} onClick={onExit}>
          <Icons.ChevLeft size={12} /> Back to editor
        </button>
      </div>

      <div className="published-body" style={{ alignItems: "center", padding: "20px 16px" }}>
        <div style={{
          width: frameW * scale,
          height: frameH * scale,
          position: "relative",
          flexShrink: 0,
        }}>
          <div style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            width: frameW,
            height: frameH,
          }}>
            <div className="phone-frame">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className={`invite-scroll tpl-${templateId}`}>
                  {widgets.map((w) => <WidgetRenderer key={w.id} widget={w} template={templateId} allWidgets={widgets} />)}
                  {!settings.removeBranding && (
                    <div style={{
                      padding: "16px", textAlign: "center",
                      fontFamily: "var(--font-ui)",
                      fontSize: 10, color: "rgba(127,127,127,0.6)",
                      letterSpacing: "0.08em", textTransform: "uppercase",
                      background: "rgba(0,0,0,0.02)"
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
    </div>
  );
}

window.PreviewMode = PreviewMode;
window.PublishedMode = PublishedMode;
