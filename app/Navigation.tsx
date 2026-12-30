"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";

export function Navigation() {
  const [menu, setMenu] = useState(false);
  const [services, setServices] = useState(false);
  const [current, setCurrent] = useState("home");
  const header = useRef<HTMLElement>(null);
  function close() {
    setMenu(false);
    setServices(false);
  }
  useEffect(() => {
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const update = () => {
      const sections = [
        "home",
        "services",
        "industries",
        "process",
        "faq",
        "contact",
      ];
      setCurrent(
        sections
          .filter(
            (id) =>
              (document.getElementById(id)?.getBoundingClientRect().top ??
                Infinity) <= 150,
          )
          .pop() || "home",
      );
    };
    update();
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", key);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <header className="top" ref={header}>
      <div className="wrap navrow">
        <Brand />
        <nav id="nav" aria-label="Main" className={menu ? "open" : ""}>
          <a
            href="#home"
            aria-current={current === "home" ? "location" : undefined}
            onClick={close}
          >
            Home
          </a>
          <div className="dropdown">
            <button
              aria-expanded={services}
              aria-current={current === "services" ? "location" : undefined}
              onClick={() => setServices(!services)}
            >
              Services <ChevronDown size={16} />
            </button>
            {services && (
              <div className="links">
                <a href="#build" onClick={close}>
                  Development
                </a>
                <a href="#grow" onClick={close}>
                  Digital marketing
                </a>
              </div>
            )}
          </div>
          {[
            ["industries", "Industries"],
            ["process", "Our process"],
            ["faq", "FAQs"],
          ].map(([id, label]) => (
            <a
              href={"#" + id}
              aria-current={current === id ? "location" : undefined}
              onClick={close}
              key={id}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn ink" onClick={close}>
          Let’s talk <ArrowUpRight />
        </a>
        <button
          className="burger"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <div aria-hidden="true" className="progress" />
    </header>
  );
}
