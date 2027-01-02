"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { Scene, type SceneName } from "./Scene";
import { useLens } from "./useLens";

const company = [
  ["/case-studies", "Case studies"],
  ["/about", "About us"],
  ["/contact", "Contact us"],
];

type MenuService = {
  slug: string;
  name: string;
  hint: string;
  scene: SceneName;
};

export function Navigation({ services }: { services: MenuService[] }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");
  const [preview, setPreview] = useState<SceneName>();
  const header = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** True while the menu is open only because the pointer is over it. */
  const hovered = useRef(false);
  const { box, move, home } = useLens<HTMLElement>(
    ":scope > [aria-current], .dropdown > [aria-current]",
    path + current,
  );
  const shown =
    preview ??
    services.find(({ slug }) => path === "/" + slug)?.scene ??
    services[0].scene;
  function close() {
    hovered.current = false;
    setMenu(false);
    setOpen(false);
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
      clearTimeout(timer.current);
    };
  }, []);
  return (
    <header className="top" ref={header}>
      <div className="wrap navrow">
        <Brand />
        <nav
          id="nav"
          ref={box}
          aria-label="Main"
          className={menu ? "open" : ""}
          onPointerOver={(event) => {
            const item = (event.target as Element).closest(
              "#nav > a, .dropdown > button",
            );
            if (item && event.pointerType === "mouse") move(item);
          }}
          onPointerLeave={home}
        >
          <span className="lens" aria-hidden="true" />
          <Link
            href="/"
            aria-current={
              path === "/" && current === "home" ? "page" : undefined
            }
            onClick={close}
          >
            Home
          </Link>
          <div
            className="dropdown"
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              clearTimeout(timer.current);
              if (!open) {
                hovered.current = true;
                setOpen(true);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "mouse" || !hovered.current) return;
              timer.current = setTimeout(close, 220);
            }}
          >
            <button
              aria-expanded={open}
              aria-current={
                (path === "/" && current === "services") ||
                services.some(({ slug }) => path === "/" + slug)
                  ? "true"
                  : undefined
              }
              onClick={() => {
                // A click on a menu opened by hover keeps it open.
                setOpen(hovered.current || !open);
                hovered.current = false;
              }}
            >
              Services <ChevronDown size={16} />
            </button>
            {open && (
              <div className="links">
                <div>
                  {services.map(({ slug, name, hint, scene }) => (
                    <Link
                      key={slug}
                      href={"/" + slug}
                      aria-current={path === "/" + slug ? "page" : undefined}
                      onClick={close}
                      onPointerEnter={() => setPreview(scene)}
                      onFocus={() => setPreview(scene)}
                    >
                      {name}
                      <small>{hint}</small>
                    </Link>
                  ))}
                  <Link href="/#services" onClick={close}>
                    All services
                  </Link>
                </div>
                <div className="menuScene" key={shown}>
                  <Scene name={shown} />
                </div>
              </div>
            )}
          </div>
          {company.map(([href, label]) => (
            <Link
              href={href}
              aria-current={path.startsWith(href) ? "page" : undefined}
              onClick={close}
              key={href}
            >
              {label}
            </Link>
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
