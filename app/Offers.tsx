"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Scene, type SceneName } from "./Scene";

export type Offer = {
  name: string;
  text: string;
  scene: SceneName;
  path?: string;
  label?: string;
};

/**
 * A service list beside a 3D model. Pointing at or focusing a service brings its
 * animated scene forward on glass. On narrow screens each scene sits in its own
 * card and plays while it is on screen.
 */
export function Offers({
  items,
  model,
  heading,
  action,
}: {
  items: Offer[];
  model: ReactNode;
  heading: ReactNode;
  action?: ReactNode;
}) {
  const [active, setActive] = useState(-1);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          target.classList.toggle("on", isIntersecting);
      },
      { rootMargin: "-18% 0px -18% 0px" },
    );
    list.current
      ?.querySelectorAll(".offerScene")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const shown = items[active];
  return (
    <div className="wrap block split">
      <div className={shown ? "stage showing" : "stage"}>
        {model}
        {shown && (
          <div className="sceneCard sheet" key={shown.name} aria-hidden="true">
            <Scene name={shown.scene} />
          </div>
        )}
      </div>
      <div className="serviceContent">
        {heading}
        <div
          className="offers"
          ref={list}
          onPointerLeave={() => setActive(-1)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setActive(-1);
          }}
        >
          {items.map(({ name, text, scene, path, label }, i) => (
            <div
              className={
                "offer lit reveal" +
                (i === active ? " active" : "") +
                (path ? " linked" : "")
              }
              key={name}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && setActive(i)
              }
              onFocus={() => setActive(i)}
            >
              <div className="offerScene">
                <Scene name={scene} />
              </div>
              <h3>{name}</h3>
              <p>{text}</p>
              {path && (
                <Link className="textLink" href={path}>
                  {label} <ArrowUpRight aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>
        {action}
      </div>
    </div>
  );
}
