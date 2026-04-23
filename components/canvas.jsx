// Canvas — the mobile frame with rendered widgets + drop targets + selection

const { useState: useState_C, useRef: useRef_C } = React;

function Canvas({
  widgets,
  selectedId,
  setSelectedId,
  templateId,
  onDropWidget,
  onReorder,
  onAddWidget,
  device,
  zoom,
  tier,
}) {
  const [dropIndex, setDropIndex] = useState_C(null);
  const [draggingFrom, setDraggingFrom] = useState_C(null);
  const scrollRef = useRef_C();

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = draggingFrom !== null ? "move" : "copy";
    setDropIndex(idx);
  };
  const handleDrop = (e, idx) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("text/widget-type");
    const fromIdx = e.dataTransfer.getData("text/from-index");
    if (type) {
      onDropWidget(type, idx);
    } else if (fromIdx !== "") {
      onReorder(parseInt(fromIdx, 10), idx);
    }
    setDropIndex(null);
    setDraggingFrom(null);
  };

  const deviceDims = {
    mobile: { w: 390, h: 844, label: "iPhone · 390 × 844" },
    tablet: { w: 768, h: 1024, label: "iPad · 768 × 1024" },
    desktop: { w: 1280, h: 800, label: "Desktop · 1280 × 800" },
  };
  const dim = deviceDims[device];

  return (
    <div className="canvas-area">
      <div className="canvas-scroll" ref={scrollRef} onClick={(e) => {
        if (e.target === e.currentTarget) setSelectedId(null);
      }}>
        <div className="device-stage" style={{ transform: `scale(${zoom})` }}>
          <div className="device-label">{dim.label}</div>
          <div
            className={device === "mobile" ? "phone-frame" : ""}
            style={device !== "mobile" ? {
              width: dim.w, height: dim.h,
              background: "white",
              borderRadius: 8,
              boxShadow: "var(--shadow-xl)",
              overflow: "hidden",
            } : { width: dim.w, height: dim.h }}
          >
            {device === "mobile" && <div className="phone-notch" />}
            <div className={device === "mobile" ? "phone-screen" : ""} style={device !== "mobile" ? { height: "100%" } : null}>
              <div className={`invite-scroll tpl-${templateId}`}>
                {widgets.length === 0 && (
                  <div
                    className="canvas-empty"
                    onDragOver={(e) => handleDragOver(e, 0)}
                    onDrop={(e) => handleDrop(e, 0)}
                  >
                    <div className="ce-icon"><Icons.Plus size={22} /></div>
                    <h3>Drag widgets here</h3>
                    <p>Start building your invitation by dragging widgets from the left panel onto the canvas.</p>
                  </div>
                )}

                {widgets.map((w, i) => (
                  <React.Fragment key={w.id}>
                    {dropIndex === i && <div className="drop-indicator" />}
                    <AddBetween onAdd={() => onAddWidget("heading", i)} />
                    <WidgetFrame
                      widget={w}
                      allWidgets={widgets}
                      index={i}
                      selected={selectedId === w.id}
                      onSelect={() => setSelectedId(w.id)}
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/from-index", String(i));
                        e.dataTransfer.effectAllowed = "move";
                        setDraggingFrom(i);
                      }}
                      onDragEnd={() => { setDraggingFrom(null); setDropIndex(null); }}
                      onDragOver={(e) => handleDragOver(e, i + 1)}
                      onDrop={(e) => handleDrop(e, i + 1)}
                      templateId={templateId}
                    />
                  </React.Fragment>
                ))}
                {dropIndex === widgets.length && <div className="drop-indicator" />}
                {widgets.length > 0 && (
                  <div
                    onDragOver={(e) => handleDragOver(e, widgets.length)}
                    onDrop={(e) => handleDrop(e, widgets.length)}
                    style={{ minHeight: 80, padding: 20, display: "grid", placeItems: "center" }}
                  >
                    <div style={{ fontSize: 11, color: "rgba(127,127,127,0.5)", textAlign: "center", fontFamily: "var(--font-ui)" }}>
                      Drop widgets here
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="canvas-hint">
        <Icons.Sparkle size={12} /> Drag widgets from the left · Click to edit
      </div>
    </div>
  );
}

function WidgetFrame({ widget, allWidgets, index, selected, onSelect, onDragStart, onDragEnd, onDragOver, onDrop, templateId }) {
  const def = WIDGET_CATALOG[widget.type];
  const LIcon = Icons[def?.icon] || Icons.Layout;
  return (
    <div
      className={`widget-wrap editable ${selected ? "selected" : ""}`}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {selected && (
        <div className="widget-toolbar">
          <span
            className="label"
            draggable
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            style={{ cursor: "grab" }}
          >
            <Icons.Drag size={12} /> {def?.label}
          </span>
        </div>
      )}
      <WidgetRenderer widget={widget} template={templateId} allWidgets={allWidgets} />
    </div>
  );
}

function AddBetween({ onAdd }) {
  return (
    <div className="add-between" onClick={onAdd} title="Add section here">
      <span className="plus">+</span>
    </div>
  );
}

window.Canvas = Canvas;
