"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type Choice = { value: string; label: string; count?: number };

/**
 * A select with the site's glass menu in place of the browser's own list. It follows
 * the listbox keyboard pattern: arrows, Home, End, typing a letter, Enter and Escape.
 */
export function Dropdown({
  label,
  choices,
  value,
  onChange,
  busy = false,
}: {
  label: string;
  choices: Choice[];
  value: string;
  onChange: (value: string) => void;
  busy?: boolean;
}) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selected = Math.max(
    0,
    choices.findIndex((choice) => choice.value === value),
  );
  const [active, setActive] = useState(selected);

  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  function show() {
    setActive(selected);
    setOpen(true);
  }
  function choose(index: number) {
    setOpen(false);
    if (index !== selected) onChange(choices[index].value);
  }
  function key(event: KeyboardEvent) {
    const { key } = event;
    if (key === "Tab") return setOpen(false);
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    const last = choices.length - 1;
    if (key === "Escape") setOpen(false);
    else if (key === "Enter" || key === " ") choose(active);
    else if (key === "ArrowDown") setActive(Math.min(last, active + 1));
    else if (key === "ArrowUp") setActive(Math.max(0, active - 1));
    else if (key === "Home") setActive(0);
    else if (key === "End") setActive(last);
    else if (key.length === 1) {
      const match = choices.findIndex((choice) =>
        choice.label.toLowerCase().startsWith(key.toLowerCase()),
      );
      if (match >= 0) setActive(match);
    } else return;
    event.preventDefault();
  }

  return (
    <div className="dropdownBox" ref={box}>
      <button
        type="button"
        role="combobox"
        className="picker"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? id + active : undefined}
        aria-busy={busy}
        data-status={value}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={key}
      >
        <i aria-hidden="true" />
        {choices[selected].label}
        <ChevronDown size={17} aria-hidden="true" />
      </button>
      {open && (
        <ul id={id} role="listbox" aria-label={label} className="options">
          {choices.map((choice, i) => (
            <li
              key={choice.value}
              id={id + i}
              role="option"
              aria-selected={i === selected}
              data-status={choice.value}
              className={i === active ? "active" : undefined}
              onPointerMove={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <i aria-hidden="true" />
              {choice.label}
              {choice.count !== undefined && <small>{choice.count}</small>}
              {i === selected && <Check size={16} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
