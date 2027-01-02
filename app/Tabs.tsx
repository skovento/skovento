"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { useLens } from "./useLens";

export function Tabs({
  label,
  tabs,
}: {
  label: string;
  tabs: { name: ReactNode; panel: ReactNode }[];
}) {
  const id = useId();
  const [active, setActive] = useState(0);
  const { box, move, home } = useLens<HTMLDivElement>(
    "[aria-selected=true]",
    active,
  );
  function key(event: KeyboardEvent) {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(id + "tab" + next)?.focus();
  }
  return (
    <div className="tabs">
      <div
        ref={box}
        role="tablist"
        aria-label={label}
        className="tablist sheet"
        onKeyDown={key}
        onPointerLeave={home}
      >
        <span className="lens" aria-hidden="true" />
        {tabs.map(({ name }, i) => (
          <button
            key={i}
            id={id + "tab" + i}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={id + "panel" + i}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onPointerEnter={(e) =>
              e.pointerType === "mouse" && move(e.currentTarget)
            }
          >
            {name}
          </button>
        ))}
      </div>
      {tabs.map(({ panel }, i) => (
        <div
          key={i}
          id={id + "panel" + i}
          role="tabpanel"
          aria-labelledby={id + "tab" + i}
          tabIndex={0}
          hidden={i !== active}
          className="panel sheet lit"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
