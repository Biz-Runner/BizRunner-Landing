import { useState, useRef, useEffect, useCallback } from "react";
import "./TabbedSection.css";

export default function TabbedSection({
  items,
  ariaLabel = "Topics",
  panelId = "tabbed-panel",
  shellClassName = "",
}) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const tabListRef = useRef(null);
  const skipTabScrollRef = useRef(true);

  const selectTab = useCallback(
    (index) => {
      if (index === active) return;
      setDirection(index > active ? 1 : -1);
      setActive(index);
    },
    [active]
  );

  useEffect(() => {
    if (skipTabScrollRef.current) {
      skipTabScrollRef.current = false;
      return;
    }
    const list = tabListRef.current;
    if (!list) return;
    const overflowsX = list.scrollWidth > list.clientWidth + 2;
    if (!overflowsX) return;
    const tab = list.querySelector(`[data-index="${active}"]`);
    tab?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [active]);

  function onKeyDown(e) {
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (active + 1) % items.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (active - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = items.length - 1;
    } else {
      return;
    }
    selectTab(next);
  }

  const current = items[active];

  return (
    <div className={`tabbed-shell card-elevated ${shellClassName}`.trim()}>
      <div className="tabbed-tabs-wrap">
        <div
          ref={tabListRef}
          className="tabbed-tabs"
          role="tablist"
          aria-label={ariaLabel}
          onKeyDown={onKeyDown}
        >
          {items.map((item, i) => (
            <button
              key={item.id ?? i}
              type="button"
              role="tab"
              data-index={i}
              id={`${panelId}-tab-${i}`}
              tabIndex={active === i ? 0 : -1}
              aria-selected={active === i}
              aria-controls={panelId}
              className={`tabbed-tab ${active === i ? "tabbed-tab--active" : ""}`}
              onClick={() => selectTab(i)}
            >
              {item.tabIcon && <span className="tabbed-tab__icon">{item.tabIcon}</span>}
              <span className="tabbed-tab__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="tabbed-tab__label tabbed-tab__label--long">{item.label}</span>
              {item.shortLabel && (
                <span className="tabbed-tab__label tabbed-tab__label--short">{item.shortLabel}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="tabbed-panels">
        <div
          key={active}
          id={panelId}
          role="tabpanel"
          aria-labelledby={`${panelId}-tab-${active}`}
          className="tabbed-panel tabbed-panel--active"
          style={{ "--dir": direction }}
        >
          <div className="tabbed-panel__inner">{current.panel}</div>
        </div>
      </div>
    </div>
  );
}
